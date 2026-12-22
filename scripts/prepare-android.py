import os
import re
import shutil
import subprocess
from PIL import Image, ImageDraw

PACKAGE_NAME = "com.recall.app"
PACKAGE_PATH = os.path.join("android", "app", "src", "main", "java", "com", "recall", "app")

MAIN_ACTIVITY_JAVA = """package com.recall.app;

import android.app.KeyguardManager;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(RecallAlarmPlugin.class);
        super.onCreate(savedInstanceState);
        handleIncomingIntent(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleIncomingIntent(intent);
    }

    private void handleIncomingIntent(Intent intent) {
        if (intent == null) return;
        boolean wakeCapture = intent.getBooleanExtra(RecallWakeService.EXTRA_WAKE_CAPTURE, false);
        if (wakeCapture) {
            applyLockScreenWakeFlags();
            RecallAlarmPlugin.dispatchVoiceWakeTriggered();
            return;
        }
        String reminderId = intent.getStringExtra(RecallAlarmReceiver.EXTRA_REMINDER_ID);
        boolean fromAlarm = intent.getBooleanExtra(RecallAlarmReceiver.EXTRA_FROM_ALARM, false);
        String quickAction = intent.getStringExtra(RecallAlarmReceiver.EXTRA_QUICK_ACTION);
        if (fromAlarm || (reminderId != null && !reminderId.isEmpty())) {
            applyLockScreenWakeFlags();
            if (reminderId != null && !reminderId.isEmpty()) {
                RecallAlarmPlugin.dispatchAlarmFired(reminderId, quickAction);
            }
        }
    }

    public void applyLockScreenWakeFlags() {
        runOnUiThread(() -> {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
                setShowWhenLocked(true);
                setTurnScreenOn(true);
                KeyguardManager km = (KeyguardManager) getSystemService(Context.KEYGUARD_SERVICE);
                if (km != null) {
                    try {
                        km.requestDismissKeyguard(this, null);
                    } catch (Exception ignored) {}
                }
            }
            getWindow().addFlags(
                WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON |
                WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED |
                WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
            );
        });
    }

    public void clearLockScreenWakeFlags() {
        runOnUiThread(() -> {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
                setShowWhenLocked(false);
                setTurnScreenOn(false);
            }
            getWindow().clearFlags(
                WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON |
                WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED |
                WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
            );
        });
    }
}
"""

ALARM_RECEIVER_JAVA = """package com.recall.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.PowerManager;
import androidx.core.content.ContextCompat;

public class RecallAlarmReceiver extends BroadcastReceiver {

    public static final String CHANNEL_ID = "recall_alarm_channel_v3";
    public static final String EXTRA_REMINDER_ID = "recall_reminder_id";
    public static final String EXTRA_REMINDER_TASK = "recall_reminder_task";
    public static final String EXTRA_REMINDER_BODY = "recall_reminder_body";
    public static final String EXTRA_REMINDER_SPEECH = "recall_reminder_speech";
    public static final String EXTRA_REMINDER_LANG = "recall_reminder_lang";
    public static final String EXTRA_REMINDER_RATE = "recall_reminder_rate";
    public static final String EXTRA_REMINDER_PITCH = "recall_reminder_pitch";
    public static final String EXTRA_REMINDER_VOICE_URI = "recall_reminder_voice_uri";
    public static final String EXTRA_REMINDER_PERSONALITY = "recall_reminder_personality";
    public static final String EXTRA_FROM_ALARM = "recall_from_alarm";
    public static final String EXTRA_QUICK_ACTION = "recall_quick_action";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null) return;

        PowerManager pm = (PowerManager) context.getSystemService(Context.POWER_SERVICE);
        PowerManager.WakeLock wakeLock = null;
        if (pm != null) {
            try {
                wakeLock = pm.newWakeLock(
                    PowerManager.PARTIAL_WAKE_LOCK | PowerManager.ACQUIRE_CAUSES_WAKEUP,
                    "Recall:ReceiverWakeLock"
                );
                wakeLock.acquire(15000L);
            } catch (Exception ignored) {
                try {
                    wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "Recall:ReceiverWakeLock");
                    wakeLock.acquire(15000L);
                } catch (Exception ignored2) {}
            }
        }

        Intent svcIntent = new Intent(context, RecallAlarmService.class);
        svcIntent.setAction(RecallAlarmService.ACTION_TRIGGER_ALARM);
        svcIntent.putExtras(intent);
        try {
            ContextCompat.startForegroundService(context, svcIntent);
        } catch (Exception e) {
            // Fallback direct activity launch if foreground service blocked
            try {
                Intent launch = new Intent(context, MainActivity.class);
                launch.putExtras(intent);
                launch.putExtra(EXTRA_FROM_ALARM, true);
                launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
                context.startActivity(launch);
            } catch (Exception ignored) {}
        }

        if (wakeLock != null && wakeLock.isHeld()) {
            try { wakeLock.release(); } catch (Exception ignored) {}
        }
    }
}
"""

ALARM_SERVICE_JAVA = """package com.recall.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.core.app.NotificationCompat;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

public class RecallAlarmService extends Service {

    public static final String ACTION_TRIGGER_ALARM = "com.recall.app.ACTION_TRIGGER_ALARM";
    public static final String ACTION_STOP_ALARM = "com.recall.app.ACTION_STOP_ALARM";

    public static volatile boolean isSpeakingNativeAlarm = false;
    public static volatile String currentAlarmReminderId = null;

    private TextToSpeech serviceTts = null;
    private AudioManager audioManager = null;
    private AudioFocusRequest focusRequest = null;
    private WindowManager windowManager = null;
    private View overlayView = null;
    private PowerManager.WakeLock wakeLock = null;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private int currentNotifId = 7001;

    public static void ensureAlarmChannel(Context context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;
            if (nm.getNotificationChannel(RecallAlarmReceiver.CHANNEL_ID) != null) return;

            NotificationChannel channel = new NotificationChannel(
                RecallAlarmReceiver.CHANNEL_ID,
                "Recall Voice Alarms",
                NotificationManager.IMPORTANCE_HIGH
            );
            channel.setDescription("Full-screen spoken reminders that override media");
            channel.enableVibration(true);
            channel.setVibrationPattern(new long[]{0, 280, 140, 280});
            channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            channel.setBypassDnd(true);
            Uri sound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            AudioAttributes attrs = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_ALARM)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();
            channel.setSound(sound, attrs);
            nm.createNotificationChannel(channel);
        }
    }

    public static void stopActiveAlarm(Context context) {
        try {
            Intent i = new Intent(context, RecallAlarmService.class);
            i.setAction(ACTION_STOP_ALARM);
            context.startService(i);
        } catch (Exception ignored) {}
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent == null || ACTION_STOP_ALARM.equals(intent.getAction())) {
            cleanupAll();
            stopForeground(true);
            stopSelf();
            return START_NOT_STICKY;
        }

        audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        windowManager = (WindowManager) getSystemService(Context.WINDOW_SERVICE);
        ensureAlarmChannel(this);

        String reminderId = intent.getStringExtra(RecallAlarmReceiver.EXTRA_REMINDER_ID);
        String task = intent.getStringExtra(RecallAlarmReceiver.EXTRA_REMINDER_TASK);
        String body = intent.getStringExtra(RecallAlarmReceiver.EXTRA_REMINDER_BODY);
        String speechText = intent.getStringExtra(RecallAlarmReceiver.EXTRA_REMINDER_SPEECH);
        String lang = intent.getStringExtra(RecallAlarmReceiver.EXTRA_REMINDER_LANG);
        float rate = intent.getFloatExtra(RecallAlarmReceiver.EXTRA_REMINDER_RATE, 1.0f);
        float pitch = intent.getFloatExtra(RecallAlarmReceiver.EXTRA_REMINDER_PITCH, 1.0f);
        String voiceURI = intent.getStringExtra(RecallAlarmReceiver.EXTRA_REMINDER_VOICE_URI);
        String personalityKey = intent.getStringExtra(RecallAlarmReceiver.EXTRA_REMINDER_PERSONALITY);

        if (task == null || task.isEmpty()) task = "SaidGently Reminder";
        if (body == null || body.isEmpty()) body = task;
        if (speechText == null || speechText.isEmpty()) speechText = body;
        if (lang == null || lang.isEmpty()) lang = "en-US";

        currentAlarmReminderId = reminderId;
        currentNotifId = (reminderId != null ? reminderId.hashCode() : (int) System.currentTimeMillis()) & 0x7fffffff;
        if (currentNotifId == 0) currentNotifId = 7001;

        acquireScreenWakeLock();

        Intent launchIntent = buildLaunchIntent(reminderId, task, body, null);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent fullScreenPi = PendingIntent.getActivity(this, currentNotifId, launchIntent, piFlags);

        Intent doneIntent = buildLaunchIntent(reminderId, task, body, "done");
        PendingIntent donePi = PendingIntent.getActivity(this, currentNotifId + 1, doneIntent, piFlags);

        Intent snoozeIntent = buildLaunchIntent(reminderId, task, body, "snooze");
        PendingIntent snoozePi = PendingIntent.getActivity(this, currentNotifId + 2, snoozeIntent, piFlags);

        Notification notification = new NotificationCompat.Builder(this, RecallAlarmReceiver.CHANNEL_ID)
            .setSmallIcon(getApplicationInfo().icon)
            .setContentTitle("SaidGently")
            .setContentText(body)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setOngoing(true)
            .setAutoCancel(false)
            .setVibrate(new long[]{0, 280, 140, 280})
            .setContentIntent(fullScreenPi)
            .setFullScreenIntent(fullScreenPi, true)
            .addAction(0, "Done", donePi)
            .addAction(0, "Snooze 10m", snoozePi)
            .build();

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            startForeground(currentNotifId, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
        } else {
            startForeground(currentNotifId, notification);
        }

        // 1. Immediately wake / show MainActivity full-screen
        try {
            startActivity(launchIntent);
        } catch (Exception ignored) {}

        // 2. If Display Over Other Apps is granted and app wasn't already foreground, also show native full-screen overlay takeover
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && Settings.canDrawOverlays(this) && !RecallAlarmPlugin.isAppForeground()) {
            showNativeOverlayTakeover(reminderId, task, body);
        }

        // 3. Notify WebView immediately if running
        if (reminderId != null && !reminderId.isEmpty()) {
            RecallAlarmPlugin.dispatchAlarmFired(reminderId, null);
        }

        // 4. Pause Wake Word listener if active so it doesn't fight for audio
        RecallWakeService.pauseTemporarily();

        // 5. Immediately speak on ALARM stream overriding music/videos/other audio!
        speakImmediately(speechText, lang, rate, pitch, voiceURI, personalityKey);

        return START_NOT_STICKY;
    }

    private Intent buildLaunchIntent(String reminderId, String task, String body, String quickAction) {
        Intent i = new Intent(this, MainActivity.class);
        i.setAction("com.recall.app.ALARM_OPEN_" + currentNotifId + (quickAction != null ? "_" + quickAction : ""));
        i.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_ID, reminderId);
        i.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_TASK, task);
        i.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_BODY, body);
        i.putExtra(RecallAlarmReceiver.EXTRA_FROM_ALARM, true);
        if (quickAction != null) {
            i.putExtra(RecallAlarmReceiver.EXTRA_QUICK_ACTION, quickAction);
        }
        i.addFlags(
            Intent.FLAG_ACTIVITY_NEW_TASK |
            Intent.FLAG_ACTIVITY_SINGLE_TOP |
            Intent.FLAG_ACTIVITY_CLEAR_TOP |
            Intent.FLAG_ACTIVITY_REORDER_TO_FRONT
        );
        return i;
    }

    private void acquireScreenWakeLock() {
        PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
        if (pm == null) return;
        try {
            wakeLock = pm.newWakeLock(
                PowerManager.SCREEN_BRIGHT_WAKE_LOCK | PowerManager.ACQUIRE_CAUSES_WAKEUP | PowerManager.ON_AFTER_RELEASE,
                "Recall:AlarmScreenWake"
            );
            wakeLock.acquire(25000L);
        } catch (Exception e) {
            try {
                wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "Recall:AlarmScreenWake");
                wakeLock.acquire(25000L);
            } catch (Exception ignored) {}
        }
    }

    private void showNativeOverlayTakeover(String reminderId, String task, String body) {
        mainHandler.post(() -> {
            removeOverlayView();
            if (windowManager == null) return;
            try {
                int overlayType = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                    ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
                    : WindowManager.LayoutParams.TYPE_PHONE;

                WindowManager.LayoutParams params = new WindowManager.LayoutParams(
                    WindowManager.LayoutParams.MATCH_PARENT,
                    WindowManager.LayoutParams.MATCH_PARENT,
                    overlayType,
                    WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
                        | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
                        | WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
                        | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN,
                    PixelFormat.TRANSLUCENT
                );
                params.gravity = Gravity.CENTER;

                LinearLayout root = new LinearLayout(this);
                root.setOrientation(LinearLayout.VERTICAL);
                root.setGravity(Gravity.CENTER);
                root.setBackgroundColor(Color.parseColor("#F5141413"));
                int pad = (int) (28 * getResources().getDisplayMetrics().density);
                root.setPadding(pad, pad, pad, pad);

                TextView eyebrow = new TextView(this);
                eyebrow.setText("IT'S TIME");
                eyebrow.setTextColor(Color.parseColor("#A3C585"));
                eyebrow.setTextSize(13f);
                eyebrow.setTypeface(Typeface.DEFAULT_BOLD);
                eyebrow.setGravity(Gravity.CENTER);
                root.addView(eyebrow);

                TextView title = new TextView(this);
                title.setText(task);
                title.setTextColor(Color.WHITE);
                title.setTextSize(28f);
                title.setTypeface(Typeface.DEFAULT_BOLD);
                title.setGravity(Gravity.CENTER);
                LinearLayout.LayoutParams tLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
                tLp.topMargin = (int) (14 * getResources().getDisplayMetrics().density);
                title.setLayoutParams(tLp);
                root.addView(title);

                TextView sub = new TextView(this);
                sub.setText(body);
                sub.setTextColor(Color.parseColor("#B8B8B2"));
                sub.setTextSize(15f);
                sub.setGravity(Gravity.CENTER);
                LinearLayout.LayoutParams sLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
                sLp.topMargin = (int) (12 * getResources().getDisplayMetrics().density);
                sLp.bottomMargin = (int) (36 * getResources().getDisplayMetrics().density);
                sub.setLayoutParams(sLp);
                root.addView(sub);

                LinearLayout btnRow = new LinearLayout(this);
                btnRow.setOrientation(LinearLayout.HORIZONTAL);
                btnRow.setGravity(Gravity.CENTER);

                Button doneBtn = makePillButton("Done", "#A3C585", "#111315");
                doneBtn.setOnClickListener(v -> {
                    removeOverlayView();
                    try { startActivity(buildLaunchIntent(reminderId, task, body, "done")); } catch (Exception ignored) {}
                    stopActiveAlarm(this);
                });

                Button snoozeBtn = makePillButton("Snooze 10m", "#262624", "#FFFFFF");
                snoozeBtn.setOnClickListener(v -> {
                    removeOverlayView();
                    try { startActivity(buildLaunchIntent(reminderId, task, body, "snooze")); } catch (Exception ignored) {}
                    stopActiveAlarm(this);
                });

                Button openBtn = makePillButton("Open", "#262624", "#FFFFFF");
                openBtn.setOnClickListener(v -> {
                    removeOverlayView();
                    try { startActivity(buildLaunchIntent(reminderId, task, body, null)); } catch (Exception ignored) {}
                });

                LinearLayout.LayoutParams bLp = new LinearLayout.LayoutParams(0, (int) (50 * getResources().getDisplayMetrics().density), 1f);
                int gap = (int) (6 * getResources().getDisplayMetrics().density);
                bLp.setMargins(gap, 0, gap, 0);
                doneBtn.setLayoutParams(bLp);
                snoozeBtn.setLayoutParams(bLp);
                openBtn.setLayoutParams(bLp);

                btnRow.addView(doneBtn);
                btnRow.addView(snoozeBtn);
                btnRow.addView(openBtn);
                root.addView(btnRow);

                overlayView = root;
                windowManager.addView(overlayView, params);
            } catch (Exception ignored) {}
        });
    }

    private Button makePillButton(String label, String bgHex, String fgHex) {
        Button b = new Button(this);
        b.setText(label);
        b.setAllCaps(false);
        b.setTextColor(Color.parseColor(fgHex));
        b.setTextSize(15f);
        b.setTypeface(Typeface.DEFAULT_BOLD);
        GradientDrawable gd = new GradientDrawable();
        gd.setColor(Color.parseColor(bgHex));
        gd.setCornerRadius(999f);
        b.setBackground(gd);
        return b;
    }

    private void removeOverlayView() {
        if (overlayView != null && windowManager != null) {
            try { windowManager.removeView(overlayView); } catch (Exception ignored) {}
            overlayView = null;
        }
    }

    private void requestAlarmFocus() {
        if (audioManager == null) return;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                AudioAttributes attrs = new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                    .build();
                focusRequest = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_EXCLUSIVE)
                    .setAudioAttributes(attrs)
                    .setAcceptsDelayedFocusGain(false)
                    .setWillPauseWhenDucked(false)
                    .setOnAudioFocusChangeListener(c -> {})
                    .build();
                audioManager.requestAudioFocus(focusRequest);
            } else {
                audioManager.requestAudioFocus(null, AudioManager.STREAM_ALARM, AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_EXCLUSIVE);
            }
        } catch (Exception ignored) {}
    }

    private void abandonAlarmFocus() {
        if (audioManager == null) return;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && focusRequest != null) {
                audioManager.abandonAudioFocusRequest(focusRequest);
                focusRequest = null;
            }
        } catch (Exception ignored) {}
    }

    private void speakImmediately(String text, String lang, float rate, float pitch, String voiceURI, String personalityKey) {
        isSpeakingNativeAlarm = true;
        requestAlarmFocus();

        // Try downloaded offline Sherpa-ONNX neural voice pack first for English!
        if (personalityKey != null && !personalityKey.isEmpty()
                && lang != null && lang.toLowerCase().startsWith("en")
                && RecallNeuralTts.getInstance(this).isVoiceDownloaded(personalityKey)) {
            RecallNeuralTts.getInstance(this).speakAsync(personalityKey, text, rate, true, () -> {
                isSpeakingNativeAlarm = false;
                abandonAlarmFocus();
                RecallAlarmPlugin.dispatchAlarmSpeechDone(currentAlarmReminderId);
            });
            return;
        }

        // Otherwise speak via Android native TextToSpeech on USAGE_ALARM
        serviceTts = new TextToSpeech(getApplicationContext(), status -> {
            if (status != TextToSpeech.SUCCESS || serviceTts == null) {
                isSpeakingNativeAlarm = false;
                abandonAlarmFocus();
                RecallAlarmPlugin.dispatchAlarmSpeechDone(currentAlarmReminderId);
                return;
            }
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                    AudioAttributes attrs = new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_ALARM)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                        .build();
                    serviceTts.setAudioAttributes(attrs);
                }
                serviceTts.setLanguage(Locale.forLanguageTag(lang));
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP && voiceURI != null && !voiceURI.isEmpty()) {
                    Set<Voice> voices = serviceTts.getVoices();
                    if (voices != null) {
                        for (Voice v : voices) {
                            if (voiceURI.equals(v.getName())) {
                                serviceTts.setVoice(v);
                                break;
                            }
                        }
                    }
                }
                serviceTts.setSpeechRate(Math.max(0.5f, Math.min(2.0f, rate)));
                serviceTts.setPitch(Math.max(0.5f, Math.min(2.0f, pitch)));
                serviceTts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String id) {}
                    @Override public void onDone(String id) { finishAlarmSpeech(); }
                    @Override public void onError(String id) { finishAlarmSpeech(); }
                    @Override public void onError(String id, int code) { finishAlarmSpeech(); }
                });
                Bundle params = new Bundle();
                params.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, 1.0f);
                params.putInt(TextToSpeech.Engine.KEY_PARAM_STREAM, AudioManager.STREAM_ALARM);
                serviceTts.speak(text, TextToSpeech.QUEUE_FLUSH, params, UUID.randomUUID().toString());
            } catch (Exception e) {
                finishAlarmSpeech();
            }
        });
    }

    private void finishAlarmSpeech() {
        isSpeakingNativeAlarm = false;
        abandonAlarmFocus();
        RecallAlarmPlugin.dispatchAlarmSpeechDone(currentAlarmReminderId);
    }

    private void cleanupAll() {
        isSpeakingNativeAlarm = false;
        currentAlarmReminderId = null;
        mainHandler.post(this::removeOverlayView);
        try { RecallNeuralTts.getInstance(this).stop(); } catch (Exception ignored) {}
        if (serviceTts != null) {
            try { serviceTts.stop(); serviceTts.shutdown(); } catch (Exception ignored) {}
            serviceTts = null;
        }
        abandonAlarmFocus();
        if (wakeLock != null && wakeLock.isHeld()) {
            try { wakeLock.release(); } catch (Exception ignored) {}
            wakeLock = null;
        }
        RecallWakeService.resumeIfEnabled();
    }

    @Override
    public void onDestroy() {
        cleanupAll();
        super.onDestroy();
    }
}
"""

NEURAL_TTS_JAVA = """package com.recall.app;

import android.content.Context;
import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioTrack;
import android.os.Build;
import com.k2fsa.sherpa.onnx.GeneratedAudio;
import com.k2fsa.sherpa.onnx.OfflineTts;
import com.k2fsa.sherpa.onnx.OfflineTtsConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsModelConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsVitsModelConfig;
import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;
import org.apache.commons.compress.archivers.tar.TarArchiveEntry;
import org.apache.commons.compress.archivers.tar.TarArchiveInputStream;
import org.apache.commons.compress.compressors.bzip2.BZip2CompressorInputStream;

public class RecallNeuralTts {

    public interface ProgressCallback {
        void onProgress(int percent, String stage);
        void onComplete(boolean success, String error);
    }

    private static volatile RecallNeuralTts INSTANCE;
    private final Context appContext;
    private final File voicesRoot;
    private final ExecutorService synthExecutor = Executors.newSingleThreadExecutor();
    private final ExecutorService downloadExecutor = Executors.newSingleThreadExecutor();
    private final Map<String, OfflineTts> loadedEngines = new HashMap<>();
    private final AtomicInteger playGeneration = new AtomicInteger(0);
    private volatile AudioTrack currentTrack = null;

    private RecallNeuralTts(Context ctx) {
        this.appContext = ctx.getApplicationContext();
        this.voicesRoot = new File(appContext.getFilesDir(), "recall_voices");
        if (!voicesRoot.exists()) voicesRoot.mkdirs();
    }

    public static RecallNeuralTts getInstance(Context ctx) {
        if (INSTANCE == null) {
            synchronized (RecallNeuralTts.class) {
                if (INSTANCE == null) {
                    INSTANCE = new RecallNeuralTts(ctx);
                }
            }
        }
        return INSTANCE;
    }

    public File getVoiceDir(String voiceKey) {
        return new File(voicesRoot, voiceKey);
    }

    public boolean isVoiceDownloaded(String voiceKey) {
        if (voiceKey == null || voiceKey.isEmpty()) return false;
        File dir = getVoiceDir(voiceKey);
        File ready = new File(dir, ".ready");
        if (!ready.exists()) return false;
        return findOnnxFile(dir) != null && findTokensFile(dir) != null;
    }

    public long getVoiceSizeBytes(String voiceKey) {
        File dir = getVoiceDir(voiceKey);
        return dirSize(dir);
    }

    private long dirSize(File f) {
        if (f == null || !f.exists()) return 0L;
        if (f.isFile()) return f.length();
        long sum = 0L;
        File[] children = f.listFiles();
        if (children != null) {
            for (File c : children) sum += dirSize(c);
        }
        return sum;
    }

    private File findOnnxFile(File dir) {
        if (dir == null || !dir.exists()) return null;
        File[] files = dir.listFiles();
        if (files == null) return null;
        for (File f : files) {
            if (f.isFile() && f.getName().endsWith(".onnx")) return f;
            if (f.isDirectory()) {
                File nested = findOnnxFile(f);
                if (nested != null) return nested;
            }
        }
        return null;
    }

    private File findTokensFile(File dir) {
        if (dir == null || !dir.exists()) return null;
        File[] files = dir.listFiles();
        if (files == null) return null;
        for (File f : files) {
            if (f.isFile() && f.getName().equals("tokens.txt")) return f;
            if (f.isDirectory()) {
                File nested = findTokensFile(f);
                if (nested != null) return nested;
            }
        }
        return null;
    }

    private File findEspeakDir(File dir) {
        if (dir == null || !dir.exists()) return null;
        File[] files = dir.listFiles();
        if (files == null) return null;
        for (File f : files) {
            if (f.isDirectory() && f.getName().equals("espeak-ng-data")) return f;
            if (f.isDirectory()) {
                File nested = findEspeakDir(f);
                if (nested != null) return nested;
            }
        }
        return null;
    }

    public void downloadVoicePack(String voiceKey, String urlStr, ProgressCallback cb) {
        downloadExecutor.execute(() -> {
            File targetDir = getVoiceDir(voiceKey);
            File tempArchive = new File(voicesRoot, voiceKey + ".tar.bz2.tmp");
            try {
                deleteRecursive(targetDir);
                targetDir.mkdirs();
                if (cb != null) cb.onProgress(2, "connecting");

                URL url = new URL(urlStr);
                HttpURLConnection conn = (HttpURLConnection) url.openConnection();
                conn.setInstanceFollowRedirects(true);
                conn.setConnectTimeout(20000);
                conn.setReadTimeout(60000);
                conn.setRequestProperty("User-Agent", "RecallApp/1.0");
                int code = conn.getResponseCode();
                if (code >= 300 && code < 400) {
                    String loc = conn.getHeaderField("Location");
                    conn.disconnect();
                    conn = (HttpURLConnection) new URL(loc).openConnection();
                    conn.setConnectTimeout(20000);
                    conn.setReadTimeout(60000);
                }

                long totalBytes = conn.getContentLengthLong();
                long downloaded = 0L;
                int lastPct = 2;

                try (InputStream in = new BufferedInputStream(conn.getInputStream(), 32768);
                     FileOutputStream out = new FileOutputStream(tempArchive)) {
                    byte[] buf = new byte[32768];
                    int read;
                    while ((read = in.read(buf)) != -1) {
                        out.write(buf, 0, read);
                        downloaded += read;
                        if (totalBytes > 0) {
                            int pct = 2 + (int) ((downloaded * 78L) / totalBytes);
                            if (pct > lastPct && pct <= 80) {
                                lastPct = pct;
                                if (cb != null) cb.onProgress(pct, "downloading");
                            }
                        }
                    }
                }
                conn.disconnect();

                if (cb != null) cb.onProgress(82, "extracting");

                // Extract .tar.bz2 cleanly into targetDir
                try (FileInputStream fis = new FileInputStream(tempArchive);
                     BufferedInputStream bis = new BufferedInputStream(fis, 65536);
                     BZip2CompressorInputStream bzis = new BZip2CompressorInputStream(bis);
                     TarArchiveInputStream tais = new TarArchiveInputStream(bzis)) {
                    TarArchiveEntry entry;
                    byte[] buf = new byte[32768];
                    String canonicalTarget = targetDir.getCanonicalPath();
                    while ((entry = tais.getNextTarEntry()) != null) {
                        File outFile = new File(targetDir, entry.getName());
                        if (!outFile.getCanonicalPath().startsWith(canonicalTarget)) {
                            continue;
                        }
                        if (entry.isDirectory()) {
                            outFile.mkdirs();
                        } else {
                            File parent = outFile.getParentFile();
                            if (parent != null && !parent.exists()) parent.mkdirs();
                            try (FileOutputStream fos = new FileOutputStream(outFile)) {
                                int len;
                                while ((len = tais.read(buf)) != -1) {
                                    fos.write(buf, 0, len);
                                }
                            }
                        }
                    }
                }
                tempArchive.delete();

                if (cb != null) cb.onProgress(95, "warming");

                File onnx = findOnnxFile(targetDir);
                File tokens = findTokensFile(targetDir);
                if (onnx == null || tokens == null) {
                    throw new Exception("Voice model files missing after extraction");
                }

                File readyMarker = new File(targetDir, ".ready");
                try (FileOutputStream rf = new FileOutputStream(readyMarker)) {
                    rf.write("ok".getBytes());
                }

                // Pre-load engine into cache so first preview is instant
                synchronized (loadedEngines) {
                    OfflineTts old = loadedEngines.remove(voiceKey);
                    if (old != null) {
                        try { old.release(); } catch (Exception ignored) {}
                    }
                }
                getOrLoadEngine(voiceKey);

                if (cb != null) {
                    cb.onProgress(100, "ready");
                    cb.onComplete(true, null);
                }
            } catch (Exception e) {
                if (tempArchive.exists()) tempArchive.delete();
                deleteRecursive(targetDir);
                if (cb != null) cb.onComplete(false, e.getMessage());
            }
        });
    }

    public boolean deleteVoicePack(String voiceKey) {
        synchronized (loadedEngines) {
            OfflineTts old = loadedEngines.remove(voiceKey);
            if (old != null) {
                try { old.release(); } catch (Exception ignored) {}
            }
        }
        return deleteRecursive(getVoiceDir(voiceKey));
    }

    private boolean deleteRecursive(File f) {
        if (f == null || !f.exists()) return true;
        if (f.isDirectory()) {
            File[] children = f.listFiles();
            if (children != null) {
                for (File c : children) deleteRecursive(c);
            }
        }
        return f.delete();
    }

    private OfflineTts getOrLoadEngine(String voiceKey) {
        synchronized (loadedEngines) {
            OfflineTts cached = loadedEngines.get(voiceKey);
            if (cached != null) return cached;
        }
        if (!isVoiceDownloaded(voiceKey)) return null;

        File dir = getVoiceDir(voiceKey);
        File onnx = findOnnxFile(dir);
        File tokens = findTokensFile(dir);
        File espeak = findEspeakDir(dir);
        if (onnx == null || tokens == null) return null;

        OfflineTtsVitsModelConfig vits = new OfflineTtsVitsModelConfig();
        vits.setModel(onnx.getAbsolutePath());
        vits.setTokens(tokens.getAbsolutePath());
        if (espeak != null) {
            vits.setDataDir(espeak.getAbsolutePath());
        }
        vits.setNoiseScale(0.667f);
        vits.setNoiseScaleW(0.8f);
        vits.setLengthScale(1.0f);

        OfflineTtsModelConfig modelConfig = new OfflineTtsModelConfig();
        modelConfig.setVits(vits);
        modelConfig.setNumThreads(2);
        modelConfig.setDebug(false);
        modelConfig.setProvider("cpu");

        OfflineTtsConfig config = new OfflineTtsConfig();
        config.setModel(modelConfig);

        OfflineTts engine = new OfflineTts(null, config);
        synchronized (loadedEngines) {
            loadedEngines.put(voiceKey, engine);
        }
        return engine;
    }

    public void stop() {
        playGeneration.incrementAndGet();
        AudioTrack t = currentTrack;
        currentTrack = null;
        if (t != null) {
            try {
                t.pause();
                t.flush();
                t.stop();
                t.release();
            } catch (Exception ignored) {}
        }
    }

    public void speakAsync(String voiceKey, String text, float speed, boolean overrideAudio, Runnable onDone) {
        stop();
        final int gen = playGeneration.incrementAndGet();
        synthExecutor.execute(() -> {
            try {
                if (gen != playGeneration.get()) {
                    if (onDone != null) onDone.run();
                    return;
                }
                OfflineTts engine = getOrLoadEngine(voiceKey);
                if (engine == null) {
                    if (onDone != null) onDone.run();
                    return;
                }
                float safeSpeed = Math.max(0.6f, Math.min(1.6f, speed));
                GeneratedAudio audio = engine.generate(text, 0, safeSpeed);
                if (gen != playGeneration.get() || audio == null) {
                    if (onDone != null) onDone.run();
                    return;
                }
                float[] samples = audio.getSamples();
                int sampleRate = audio.getSampleRate();
                if (samples == null || samples.length == 0 || sampleRate <= 0) {
                    if (onDone != null) onDone.run();
                    return;
                }

                // Convert float [-1, 1] to 16-bit PCM for maximum device compatibility
                short[] pcm = new short[samples.length];
                for (int i = 0; i < samples.length; i++) {
                    float s = Math.max(-1.0f, Math.min(1.0f, samples[i]));
                    pcm[i] = (short) (s * 32767.0f);
                }

                int minBuf = AudioTrack.getMinBufferSize(sampleRate, AudioFormat.CHANNEL_OUT_MONO, AudioFormat.ENCODING_PCM_16BIT);
                int bufSize = Math.max(minBuf, pcm.length * 2);

                AudioAttributes attrs = new AudioAttributes.Builder()
                    .setUsage(overrideAudio ? AudioAttributes.USAGE_ALARM : AudioAttributes.USAGE_MEDIA)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                    .build();
                AudioFormat format = new AudioFormat.Builder()
                    .setSampleRate(sampleRate)
                    .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                    .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                    .build();

                AudioTrack track = new AudioTrack(attrs, format, bufSize, AudioTrack.MODE_STATIC, android.media.AudioManager.AUDIO_SESSION_ID_GENERATE);
                track.write(pcm, 0, pcm.length);

                if (gen != playGeneration.get()) {
                    track.release();
                    if (onDone != null) onDone.run();
                    return;
                }

                currentTrack = track;
                track.play();

                long durationMs = (long) ((samples.length * 1000.0) / sampleRate) + 120L;
                long start = System.currentTimeMillis();
                while (gen == playGeneration.get() && (System.currentTimeMillis() - start) < durationMs) {
                    try { Thread.sleep(40); } catch (InterruptedException ignored) { break; }
                }

                if (currentTrack == track) {
                    currentTrack = null;
                    try { track.stop(); track.release(); } catch (Exception ignored) {}
                }
            } catch (Exception ignored) {}
            if (onDone != null) onDone.run();
        });
    }
}
"""

WAKE_SERVICE_JAVA = """package com.recall.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import androidx.core.app.NotificationCompat;
import java.util.ArrayList;
import java.util.Locale;

public class RecallWakeService extends Service {

    public static final String WAKE_CHANNEL_ID = "recall_wake_channel_v1";
    public static final String EXTRA_WAKE_CAPTURE = "recall_wake_capture";
    public static final int WAKE_NOTIF_ID = 7999;

    private static volatile boolean running = false;
    private static volatile boolean paused = false;
    private static volatile RecallWakeService activeService = null;

    private SpeechRecognizer recognizer = null;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private long lastWakeAt = 0L;

    public static boolean isRunning() {
        return running;
    }

    public static void pauseTemporarily() {
        paused = true;
        RecallWakeService svc = activeService;
        if (svc != null) {
            svc.mainHandler.post(svc::stopListeningInternal);
        }
    }

    public static void resumeIfEnabled() {
        if (!running) return;
        paused = false;
        RecallWakeService svc = activeService;
        if (svc != null) {
            svc.mainHandler.postDelayed(svc::startListeningInternal, 700);
        }
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        activeService = this;
        running = true;
        paused = false;

        ensureChannel();
        Intent openIntent = new Intent(this, MainActivity.class);
        openIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) piFlags |= PendingIntent.FLAG_IMMUTABLE;
        PendingIntent pi = PendingIntent.getActivity(this, WAKE_NOTIF_ID, openIntent, piFlags);

        Notification notif = new NotificationCompat.Builder(this, WAKE_CHANNEL_ID)
            .setSmallIcon(getApplicationInfo().icon)
            .setContentTitle("SaidGently Voice Wake Active")
            .setContentText("Say Hey Recall anytime to open and add a reminder")
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .setOngoing(true)
            .setContentIntent(pi)
            .build();

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            startForeground(WAKE_NOTIF_ID, notif, ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE);
        } else {
            startForeground(WAKE_NOTIF_ID, notif);
        }

        mainHandler.post(this::startListeningInternal);
        return START_STICKY;
    }

    private void ensureChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null || nm.getNotificationChannel(WAKE_CHANNEL_ID) != null) return;
            NotificationChannel ch = new NotificationChannel(WAKE_CHANNEL_ID, "Recall Voice Wake", NotificationManager.IMPORTANCE_LOW);
            ch.setDescription("Listens for Hey Recall so you can open Recall hands-free");
            ch.setSound(null, null);
            nm.createNotificationChannel(ch);
        }
    }

    private void startListeningInternal() {
        if (!running || paused) return;
        try {
            stopListeningInternal();
            if (!SpeechRecognizer.isRecognitionAvailable(this)) return;
            recognizer = SpeechRecognizer.createSpeechRecognizer(this);
            recognizer.setRecognitionListener(new RecognitionListener() {
                @Override public void onReadyForSpeech(Bundle params) {}
                @Override public void onBeginningOfSpeech() {}
                @Override public void onRmsChanged(float rmsdB) {}
                @Override public void onBufferReceived(byte[] buffer) {}
                @Override public void onEndOfSpeech() {}

                @Override
                public void onError(int error) {
                    if (running && !paused) {
                        long delay = (error == SpeechRecognizer.ERROR_RECOGNIZER_BUSY) ? 1800 : 900;
                        mainHandler.postDelayed(RecallWakeService.this::startListeningInternal, delay);
                    }
                }

                @Override
                public void onResults(Bundle results) {
                    checkMatches(results);
                    if (running && !paused) {
                        mainHandler.postDelayed(RecallWakeService.this::startListeningInternal, 500);
                    }
                }

                @Override
                public void onPartialResults(Bundle partialResults) {
                    checkMatches(partialResults);
                }

                @Override public void onEvent(int eventType, Bundle params) {}
            });

            Intent recIntent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
            recIntent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
            recIntent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, Locale.getDefault().toLanguageTag());
            recIntent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
            recIntent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 3);
            recognizer.startListening(recIntent);
        } catch (Exception e) {
            if (running && !paused) {
                mainHandler.postDelayed(this::startListeningInternal, 2000);
            }
        }
    }

    private void checkMatches(Bundle bundle) {
        if (bundle == null || paused) return;
        ArrayList<String> matches = bundle.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        if (matches == null) return;
        for (String m : matches) {
            if (m == null) continue;
            String low = m.toLowerCase(Locale.ROOT);
            if (low.contains("hey recall") || low.contains("open recall") || low.equals("recall") || low.startsWith("recall ")) {
                long now = System.currentTimeMillis();
                if (now - lastWakeAt < 3500L) return;
                lastWakeAt = now;
                triggerOpenRecall();
                break;
            }
        }
    }

    private void triggerOpenRecall() {
        pauseTemporarily();
        Intent launch = new Intent(this, MainActivity.class);
        launch.putExtra(EXTRA_WAKE_CAPTURE, true);
        launch.addFlags(
            Intent.FLAG_ACTIVITY_NEW_TASK |
            Intent.FLAG_ACTIVITY_SINGLE_TOP |
            Intent.FLAG_ACTIVITY_CLEAR_TOP |
            Intent.FLAG_ACTIVITY_REORDER_TO_FRONT
        );
        try { startActivity(launch); } catch (Exception ignored) {}
        RecallAlarmPlugin.dispatchVoiceWakeTriggered();
    }

    private void stopListeningInternal() {
        if (recognizer != null) {
            try {
                recognizer.stopListening();
                recognizer.cancel();
                recognizer.destroy();
            } catch (Exception ignored) {}
            recognizer = null;
        }
    }

    @Override
    public void onDestroy() {
        running = false;
        paused = true;
        activeService = null;
        mainHandler.removeCallbacksAndMessages(null);
        stopListeningInternal();
        super.onDestroy();
    }
}
"""

ALARM_PLUGIN_JAVA = """package com.recall.app;

import android.app.Activity;
import android.app.AlarmManager;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.PowerManager;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

@CapacitorPlugin(name = "RecallAlarm")
public class RecallAlarmPlugin extends Plugin implements TextToSpeech.OnInitListener {

    private static volatile RecallAlarmPlugin activeInstance = null;
    private static volatile String pendingReminderId = null;
    private static volatile String pendingQuickAction = null;
    private static volatile boolean pendingVoiceWake = false;

    private TextToSpeech tts = null;
    private volatile boolean ttsReady = false;
    private AudioManager audioManager = null;
    private AudioFocusRequest currentFocusRequest = null;
    private final Map<String, PluginCall> pendingSpeakCalls = new HashMap<>();
    private final Handler mainHandler = new Handler(Looper.getMainLooper());

    public static boolean isAppForeground() {
        RecallAlarmPlugin inst = activeInstance;
        return inst != null && inst.getActivity() != null && !inst.getActivity().isFinishing();
    }

    public static void dispatchAlarmFired(String reminderId, String quickAction) {
        pendingReminderId = reminderId;
        pendingQuickAction = quickAction;
        RecallAlarmPlugin inst = activeInstance;
        if (inst != null) {
            JSObject data = new JSObject();
            data.put("reminderId", reminderId);
            data.put("quickAction", quickAction != null ? quickAction : "");
            data.put("nativeSpeaking", RecallAlarmService.isSpeakingNativeAlarm);
            inst.notifyListeners("alarmFired", data, true);
        }
    }

    public static void dispatchAlarmSpeechDone(String reminderId) {
        RecallAlarmPlugin inst = activeInstance;
        if (inst != null) {
            JSObject data = new JSObject();
            data.put("reminderId", reminderId != null ? reminderId : "");
            inst.notifyListeners("alarmSpeechDone", data, true);
        }
    }

    public static void dispatchVoiceWakeTriggered() {
        pendingVoiceWake = true;
        RecallAlarmPlugin inst = activeInstance;
        if (inst != null) {
            JSObject data = new JSObject();
            data.put("triggered", true);
            inst.notifyListeners("voiceWakeTriggered", data, true);
        }
    }

    @Override
    public void load() {
        activeInstance = this;
        audioManager = (AudioManager) getContext().getSystemService(Context.AUDIO_SERVICE);
        RecallAlarmService.ensureAlarmChannel(getContext());
        initTtsEngine();
    }

    private void initTtsEngine() {
        try {
            if (tts != null) {
                try { tts.shutdown(); } catch (Exception ignored) {}
            }
            ttsReady = false;
            tts = new TextToSpeech(getContext().getApplicationContext(), this);
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String utteranceId) {}
                @Override public void onDone(String utteranceId) {
                    abandonAudioFocus();
                    resolveSpeakCall(utteranceId, true);
                }
                @Override public void onError(String utteranceId) {
                    abandonAudioFocus();
                    resolveSpeakCall(utteranceId, false);
                }
                @Override public void onError(String utteranceId, int errorCode) {
                    abandonAudioFocus();
                    resolveSpeakCall(utteranceId, false);
                }
            });
        } catch (Exception ignored) {}
    }

    private void resolveSpeakCall(String utteranceId, boolean success) {
        PluginCall call;
        synchronized (pendingSpeakCalls) {
            call = pendingSpeakCalls.remove(utteranceId);
        }
        if (call != null) {
            JSObject res = new JSObject();
            res.put("completed", success);
            call.resolve(res);
        }
    }

    @Override
    public void onInit(int status) {
        if (status == TextToSpeech.SUCCESS) {
            ttsReady = true;
            JSObject data = new JSObject();
            data.put("ready", true);
            notifyListeners("ttsReady", data, true);
        } else {
            ttsReady = false;
        }
    }

    @Override
    protected void handleOnDestroy() {
        abandonAudioFocus();
        if (tts != null) {
            try { tts.stop(); tts.shutdown(); } catch (Exception ignored) {}
            tts = null;
        }
        if (activeInstance == this) activeInstance = null;
        super.handleOnDestroy();
    }

    private void requestAudioFocus(boolean overrideAudio) {
        if (audioManager == null) return;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                abandonAudioFocus();
                AudioAttributes attrs = new AudioAttributes.Builder()
                    .setUsage(overrideAudio ? AudioAttributes.USAGE_ALARM : AudioAttributes.USAGE_ASSISTANCE_ACCESSIBILITY)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                    .build();
                int focusGain = overrideAudio
                    ? AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_EXCLUSIVE
                    : AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK;
                AudioFocusRequest req = new AudioFocusRequest.Builder(focusGain)
                    .setAudioAttributes(attrs)
                    .setAcceptsDelayedFocusGain(false)
                    .setWillPauseWhenDucked(false)
                    .setOnAudioFocusChangeListener(focusChange -> {})
                    .build();
                currentFocusRequest = req;
                audioManager.requestAudioFocus(req);
            } else {
                int stream = overrideAudio ? AudioManager.STREAM_ALARM : AudioManager.STREAM_MUSIC;
                int gain = overrideAudio
                    ? AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_EXCLUSIVE
                    : AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK;
                audioManager.requestAudioFocus(null, stream, gain);
            }
        } catch (Exception ignored) {}
    }

    private void abandonAudioFocus() {
        if (audioManager == null) return;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && currentFocusRequest != null) {
                audioManager.abandonAudioFocusRequest(currentFocusRequest);
                currentFocusRequest = null;
            }
        } catch (Exception ignored) {}
    }

    @PluginMethod
    public void scheduleAlarm(PluginCall call) {
        String id = call.getString("id", "");
        Long when = call.getLong("when", 0L);
        String task = call.getString("task", "SaidGently Reminder");
        String body = call.getString("body", task);
        String speechText = call.getString("speechText", body);
        String lang = call.getString("lang", "en-US");
        Float rate = call.getFloat("rate", 1.0f);
        Float pitch = call.getFloat("pitch", 1.0f);
        String voiceURI = call.getString("voiceURI", "");
        String personalityKey = call.getString("personalityKey", "warm");

        if (id == null || id.isEmpty() || when == null || when <= 0L) {
            call.reject("Invalid alarm id or timestamp");
            return;
        }

        Context ctx = getContext();
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null) {
            call.reject("AlarmManager unavailable");
            return;
        }

        int reqCode = id.hashCode() & 0x7fffffff;
        if (reqCode == 0) reqCode = 7001;
        Intent intent = new Intent(ctx, RecallAlarmReceiver.class);
        intent.setAction("com.recall.app.ALARM_" + reqCode);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_ID, id);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_TASK, task);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_BODY, body);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_SPEECH, speechText);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_LANG, lang);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_RATE, rate != null ? rate : 1.0f);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_PITCH, pitch != null ? pitch : 1.0f);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_VOICE_URI, voiceURI);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_PERSONALITY, personalityKey);

        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) piFlags |= PendingIntent.FLAG_IMMUTABLE;
        PendingIntent alarmPi = PendingIntent.getBroadcast(ctx, reqCode, intent, piFlags);

        Intent showIntent = new Intent(ctx, MainActivity.class);
        showIntent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_ID, id);
        showIntent.putExtra(RecallAlarmReceiver.EXTRA_FROM_ALARM, true);
        PendingIntent showPi = PendingIntent.getActivity(ctx, reqCode, showIntent, piFlags);

        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                AlarmManager.AlarmClockInfo info = new AlarmManager.AlarmClockInfo(when, showPi);
                am.setAlarmClock(info, alarmPi);
            } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, alarmPi);
            } else {
                am.setExact(AlarmManager.RTC_WAKEUP, when, alarmPi);
            }
        } catch (SecurityException se) {
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, alarmPi);
                } else {
                    am.set(AlarmManager.RTC_WAKEUP, when, alarmPi);
                }
            } catch (Exception ignored) {}
        }

        JSObject res = new JSObject();
        res.put("scheduled", true);
        call.resolve(res);
    }

    @PluginMethod
    public void cancelAlarm(PluginCall call) {
        String id = call.getString("id", "");
        if (id == null || id.isEmpty()) {
            call.resolve();
            return;
        }
        Context ctx = getContext();
        int reqCode = id.hashCode() & 0x7fffffff;
        if (reqCode == 0) reqCode = 7001;

        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am != null) {
            Intent intent = new Intent(ctx, RecallAlarmReceiver.class);
            intent.setAction("com.recall.app.ALARM_" + reqCode);
            int piFlags = PendingIntent.FLAG_NO_CREATE;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) piFlags |= PendingIntent.FLAG_IMMUTABLE;
            PendingIntent pi = PendingIntent.getBroadcast(ctx, reqCode, intent, piFlags);
            if (pi != null) {
                am.cancel(pi);
                pi.cancel();
            }
        }

        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            try { nm.cancel(reqCode); } catch (Exception ignored) {}
        }
        call.resolve();
    }

    @PluginMethod
    public void consumePendingAlarm(PluginCall call) {
        JSObject res = new JSObject();
        res.put("reminderId", pendingReminderId);
        res.put("quickAction", pendingQuickAction);
        res.put("nativeSpeaking", RecallAlarmService.isSpeakingNativeAlarm);
        res.put("voiceWake", pendingVoiceWake);
        pendingReminderId = null;
        pendingQuickAction = null;
        pendingVoiceWake = false;
        call.resolve(res);
    }

    @PluginMethod
    public void clearAlarmFlags(PluginCall call) {
        RecallAlarmService.stopActiveAlarm(getContext());
        Activity act = getActivity();
        if (act instanceof MainActivity) {
            ((MainActivity) act).clearLockScreenWakeFlags();
        }
        String id = call.getString("id", "");
        if (id != null && !id.isEmpty()) {
            NotificationManager nm = (NotificationManager) getContext().getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) {
                int reqCode = id.hashCode() & 0x7fffffff;
                if (reqCode == 0) reqCode = 7001;
                try { nm.cancel(reqCode); } catch (Exception ignored) {}
            }
        }
        call.resolve();
    }

    @PluginMethod
    public void speakAlarm(PluginCall call) {
        String text = call.getString("text", "");
        String lang = call.getString("lang", "en-US");
        Float rate = call.getFloat("rate", 1.0f);
        Float pitch = call.getFloat("pitch", 1.0f);
        String voiceURI = call.getString("voiceURI", "");
        String personalityKey = call.getString("personalityKey", "");
        Boolean overrideAudio = call.getBoolean("overrideAudio", false);

        if (text == null || text.trim().isEmpty()) {
            JSObject res = new JSObject();
            res.put("completed", true);
            call.resolve(res);
            return;
        }

        float safeRate = rate != null ? rate : 1.0f;
        float safePitch = pitch != null ? pitch : 1.0f;
        boolean safeOverride = Boolean.TRUE.equals(overrideAudio);

        // 1. Prefer downloaded offline Sherpa-ONNX neural voice pack when installed for this character (English)
        if (personalityKey != null && !personalityKey.isEmpty()
                && lang != null && lang.toLowerCase().startsWith("en")
                && RecallNeuralTts.getInstance(getContext()).isVoiceDownloaded(personalityKey)) {
            try { if (tts != null) tts.stop(); } catch (Exception ignored) {}
            requestAudioFocus(safeOverride);
            RecallNeuralTts.getInstance(getContext()).speakAsync(personalityKey, text, safeRate, safeOverride, () -> {
                abandonAudioFocus();
                JSObject res = new JSObject();
                res.put("completed", true);
                res.put("engine", "neural");
                call.resolve(res);
            });
            return;
        }

        // 2. Fallback to pre-warmed local Android TextToSpeech
        if (tts == null) initTtsEngine();
        if (!ttsReady) {
            mainHandler.postDelayed(() -> performSpeak(call, text, lang, safeRate, safePitch, voiceURI, safeOverride), 250);
            return;
        }
        performSpeak(call, text, lang, safeRate, safePitch, voiceURI, safeOverride);
    }

    private void performSpeak(PluginCall call, String text, String lang, float rate, float pitch, String voiceURI, boolean overrideAudio) {
        if (tts == null || !ttsReady) {
            call.reject("TTS engine not ready");
            return;
        }
        try {
            RecallNeuralTts.getInstance(getContext()).stop();
            synchronized (pendingSpeakCalls) {
                for (PluginCall prev : pendingSpeakCalls.values()) {
                    JSObject r = new JSObject();
                    r.put("completed", false);
                    prev.resolve(r);
                }
                pendingSpeakCalls.clear();
            }

            requestAudioFocus(overrideAudio);

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                AudioAttributes attrs = new AudioAttributes.Builder()
                    .setUsage(overrideAudio ? AudioAttributes.USAGE_ALARM : AudioAttributes.USAGE_ASSISTANCE_ACCESSIBILITY)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                    .build();
                tts.setAudioAttributes(attrs);
            }

            Locale locale = Locale.forLanguageTag(lang != null ? lang : "en-US");
            tts.setLanguage(locale);

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP && voiceURI != null && !voiceURI.isEmpty()) {
                Set<Voice> voices = tts.getVoices();
                if (voices != null) {
                    for (Voice v : voices) {
                        if (voiceURI.equals(v.getName())) {
                            tts.setVoice(v);
                            break;
                        }
                    }
                }
            }

            tts.setSpeechRate(Math.max(0.5f, Math.min(2.0f, rate)));
            tts.setPitch(Math.max(0.5f, Math.min(2.0f, pitch)));

            String utteranceId = UUID.randomUUID().toString();
            synchronized (pendingSpeakCalls) {
                pendingSpeakCalls.put(utteranceId, call);
            }

            Bundle params = new Bundle();
            params.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, 1.0f);
            if (overrideAudio) {
                params.putInt(TextToSpeech.Engine.KEY_PARAM_STREAM, AudioManager.STREAM_ALARM);
            }

            int result = tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, utteranceId);
            if (result != TextToSpeech.SUCCESS) {
                synchronized (pendingSpeakCalls) {
                    pendingSpeakCalls.remove(utteranceId);
                }
                abandonAudioFocus();
                call.reject("TTS speak failed");
            }
        } catch (Exception e) {
            abandonAudioFocus();
            call.reject("TTS error: " + e.getMessage());
        }
    }

    @PluginMethod
    public void stopSpeech(PluginCall call) {
        try { RecallNeuralTts.getInstance(getContext()).stop(); } catch (Exception ignored) {}
        try {
            if (tts != null) tts.stop();
            abandonAudioFocus();
            synchronized (pendingSpeakCalls) {
                for (PluginCall prev : pendingSpeakCalls.values()) {
                    JSObject r = new JSObject();
                    r.put("completed", false);
                    prev.resolve(r);
                }
                pendingSpeakCalls.clear();
            }
        } catch (Exception ignored) {}
        call.resolve();
    }

    @PluginMethod
    public void getVoices(PluginCall call) {
        JSArray arr = new JSArray();
        if (tts != null && ttsReady && Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            try {
                Set<Voice> voiceSet = tts.getVoices();
                if (voiceSet != null) {
                    List<Voice> list = new ArrayList<>(voiceSet);
                    for (int i = 0; i < list.size(); i++) {
                        Voice v = list.get(i);
                        Locale loc = v.getLocale();
                        JSObject obj = new JSObject();
                        obj.put("voiceURI", v.getName());
                        obj.put("name", v.getName());
                        obj.put("displayName", loc != null ? (loc.getDisplayLanguage() + " " + loc.getDisplayCountry()) : v.getName());
                        obj.put("lang", loc != null ? loc.toLanguageTag() : "en-US");
                        obj.put("localService", !v.isNetworkConnectionRequired());
                        obj.put("quality", v.getQuality());
                        Set<String> feats = v.getFeatures();
                        obj.put("features", feats != null ? feats.toString() : "");
                        arr.put(obj);
                    }
                }
            } catch (Exception ignored) {}
        }
        JSObject res = new JSObject();
        res.put("ready", ttsReady);
        res.put("voices", arr);
        call.resolve(res);
    }

    /* ---------- Downloadable Offline Neural Voice Packs ---------- */
    @PluginMethod
    public void getVoicePacksStatus(PluginCall call) {
        String[] keys = new String[]{"warm", "buttery", "airy", "bold", "mellow"};
        RecallNeuralTts neural = RecallNeuralTts.getInstance(getContext());
        JSObject packs = new JSObject();
        for (String k : keys) {
            JSObject info = new JSObject();
            boolean dl = neural.isVoiceDownloaded(k);
            info.put("downloaded", dl);
            info.put("sizeBytes", dl ? neural.getVoiceSizeBytes(k) : 0L);
            packs.put(k, info);
        }
        JSObject res = new JSObject();
        res.put("supported", true);
        res.put("packs", packs);
        call.resolve(res);
    }

    @PluginMethod
    public void downloadVoicePack(PluginCall call) {
        String voiceKey = call.getString("voiceKey", "");
        String url = call.getString("url", "");
        if (voiceKey == null || voiceKey.isEmpty() || url == null || url.isEmpty()) {
            call.reject("Missing voiceKey or url");
            return;
        }
        RecallNeuralTts.getInstance(getContext()).downloadVoicePack(voiceKey, url, new RecallNeuralTts.ProgressCallback() {
            @Override
            public void onProgress(int percent, String stage) {
                JSObject ev = new JSObject();
                ev.put("voiceKey", voiceKey);
                ev.put("percent", percent);
                ev.put("stage", stage);
                notifyListeners("voiceDownloadProgress", ev, true);
            }

            @Override
            public void onComplete(boolean success, String error) {
                if (success) {
                    JSObject res = new JSObject();
                    res.put("voiceKey", voiceKey);
                    res.put("downloaded", true);
                    call.resolve(res);
                } else {
                    call.reject(error != null ? error : "Download failed");
                }
            }
        });
    }

    @PluginMethod
    public void deleteVoicePack(PluginCall call) {
        String voiceKey = call.getString("voiceKey", "");
        if (voiceKey != null && !voiceKey.isEmpty()) {
            RecallNeuralTts.getInstance(getContext()).deleteVoicePack(voiceKey);
        }
        JSObject res = new JSObject();
        res.put("deleted", true);
        call.resolve(res);
    }

    /* ---------- Hey Recall Voice Wake Service ---------- */
    @PluginMethod
    public void setVoiceWakeEnabled(PluginCall call) {
        boolean enabled = Boolean.TRUE.equals(call.getBoolean("enabled", false));
        Context ctx = getContext();
        Intent svc = new Intent(ctx, RecallWakeService.class);
        try {
            if (enabled) {
                ContextCompat.startForegroundService(ctx, svc);
            } else {
                ctx.stopService(svc);
            }
            JSObject res = new JSObject();
            res.put("enabled", enabled);
            call.resolve(res);
        } catch (Exception e) {
            call.reject("Could not toggle voice wake: " + e.getMessage());
        }
    }

    @PluginMethod
    public void getVoiceWakeStatus(PluginCall call) {
        JSObject res = new JSObject();
        res.put("enabled", RecallWakeService.isRunning());
        call.resolve(res);
    }

    @PluginMethod
    public void pauseVoiceWake(PluginCall call) {
        RecallWakeService.pauseTemporarily();
        call.resolve();
    }

    @PluginMethod
    public void resumeVoiceWake(PluginCall call) {
        RecallWakeService.resumeIfEnabled();
        call.resolve();
    }

    /* ---------- Special Android Permissions ---------- */
    @PluginMethod
    public void checkSpecialPermissions(PluginCall call) {
        Context ctx = getContext();
        boolean overlay = Build.VERSION.SDK_INT < Build.VERSION_CODES.M || Settings.canDrawOverlays(ctx);

        boolean battery = true;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            PowerManager pm = (PowerManager) ctx.getSystemService(Context.POWER_SERVICE);
            if (pm != null) battery = pm.isIgnoringBatteryOptimizations(ctx.getPackageName());
        }

        boolean exactAlarm = true;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
            if (am != null) exactAlarm = am.canScheduleExactAlarms();
        }

        boolean fullScreenIntent = true;
        if (Build.VERSION.SDK_INT >= 34) {
            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) fullScreenIntent = nm.canUseFullScreenIntent();
        }

        JSObject res = new JSObject();
        res.put("overlay", overlay);
        res.put("battery", battery);
        res.put("exactAlarm", exactAlarm);
        res.put("fullScreenIntent", fullScreenIntent);
        res.put("voiceWake", RecallWakeService.isRunning());
        call.resolve(res);
    }

    @PluginMethod
    public void openOverlaySettings(PluginCall call) {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                Intent intent = new Intent(
                    Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                    Uri.parse("package:" + getContext().getPackageName())
                );
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(intent);
            }
            call.resolve();
        } catch (Exception e) {
            call.reject("Could not open overlay settings");
        }
    }

    @PluginMethod
    public void openBatterySettings(PluginCall call) {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                try {
                    Intent intent = new Intent(
                        Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS,
                        Uri.parse("package:" + getContext().getPackageName())
                    );
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    getContext().startActivity(intent);
                } catch (Exception fallbackEx) {
                    Intent intent = new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS);
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    getContext().startActivity(intent);
                }
            }
            call.resolve();
        } catch (Exception e) {
            call.reject("Could not open battery settings");
        }
    }

    @PluginMethod
    public void openFullScreenIntentSettings(PluginCall call) {
        try {
            if (Build.VERSION.SDK_INT >= 34) {
                Intent intent = new Intent(
                    "android.settings.MANAGE_APP_USE_FULL_SCREEN_INTENT",
                    Uri.parse("package:" + getContext().getPackageName())
                );
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(intent);
            }
            call.resolve();
        } catch (Exception e) {
            call.reject("Could not open full-screen intent settings");
        }
    }
}
"""

SHORTCUTS_XML = """<?xml version="1.0" encoding="utf-8"?>
<shortcuts xmlns:android="http://schemas.android.com/apk/res/android">
    <shortcut
        android:shortcutId="open_recall"
        android:enabled="true"
        android:icon="@mipmap/ic_launcher"
        android:shortcutShortLabel="@string/app_name"
        android:shortcutLongLabel="@string/app_name">
        <intent
            android:action="android.intent.action.VIEW"
            android:targetPackage="com.recall.app"
            android:targetClass="com.recall.app.MainActivity" />
        <categories android:name="android.shortcut.conversation" />
    </shortcut>
</shortcuts>
"""


def get_version_code():
    try:
        out = subprocess.check_output(['git', 'rev-list', '--count', 'HEAD'], stderr=subprocess.DEVNULL).decode().strip()
        return max(10, int(out) + 10)
    except Exception:
        return 100


def generate_icons():
    icon_src = os.path.join('app', 'icons', 'icon-512.png')
    if not os.path.exists(icon_src):
        print(f"Source icon not found: {icon_src}")
        return

    im = Image.open(icon_src).convert('RGBA')
    res_dir = os.path.join('android', 'app', 'src', 'main', 'res')
    if not os.path.exists(res_dir):
        print(f"Res dir does not exist yet: {res_dir}")
        return

    densities = {
        'mipmap-mdpi': (48, 108),
        'mipmap-hdpi': (72, 162),
        'mipmap-xhdpi': (96, 216),
        'mipmap-xxhdpi': (144, 324),
        'mipmap-xxxhdpi': (192, 432),
    }

    for folder, (std_size, fg_size) in densities.items():
        target_dir = os.path.join(res_dir, folder)
        os.makedirs(target_dir, exist_ok=True)

        std_icon = im.resize((std_size, std_size), Image.Resampling.LANCZOS)
        std_icon.save(os.path.join(target_dir, 'ic_launcher.png'), 'PNG')

        mask = Image.new('L', (std_size, std_size), 0)
        draw = ImageDraw.Draw(mask)
        draw.ellipse((0, 0, std_size, std_size), fill=255)
        round_icon = Image.new('RGBA', (std_size, std_size), (0, 0, 0, 0))
        round_icon.paste(std_icon, (0, 0), mask=mask)
        round_icon.save(os.path.join(target_dir, 'ic_launcher_round.png'), 'PNG')

        fg_canvas = Image.new('RGBA', (fg_size, fg_size), (0, 0, 0, 0))
        inner_size = int(fg_size * 0.70)
        offset = (fg_size - inner_size) // 2
        scaled_inner = im.resize((inner_size, inner_size), Image.Resampling.LANCZOS)
        fg_canvas.paste(scaled_inner, (offset, offset), mask=scaled_inner)
        fg_canvas.save(os.path.join(target_dir, 'ic_launcher_foreground.png'), 'PNG')

        print(f"Generated icons for {folder}")


def write_native_java_plugins():
    if not os.path.exists(os.path.join('android', 'app', 'src', 'main')):
        print("Android project not generated yet; skipping Java plugins.")
        return
    os.makedirs(PACKAGE_PATH, exist_ok=True)

    files = {
        'MainActivity.java': MAIN_ACTIVITY_JAVA,
        'RecallAlarmReceiver.java': ALARM_RECEIVER_JAVA,
        'RecallAlarmService.java': ALARM_SERVICE_JAVA,
        'RecallNeuralTts.java': NEURAL_TTS_JAVA,
        'RecallWakeService.java': WAKE_SERVICE_JAVA,
        'RecallAlarmPlugin.java': ALARM_PLUGIN_JAVA,
    }
    for fname, code in files.items():
        target = os.path.join(PACKAGE_PATH, fname)
        with open(target, 'w', encoding='utf-8') as f:
            f.write(code)
        print(f"Wrote native Android class: {target}")

    xml_dir = os.path.join('android', 'app', 'src', 'main', 'res', 'xml')
    os.makedirs(xml_dir, exist_ok=True)
    with open(os.path.join(xml_dir, 'shortcuts.xml'), 'w', encoding='utf-8') as f:
        f.write(SHORTCUTS_XML)
    print("Wrote res/xml/shortcuts.xml for Assistant voice open.")


def patch_manifest():
    manifest_path = os.path.join('android', 'app', 'src', 'main', 'AndroidManifest.xml')
    if not os.path.exists(manifest_path):
        print(f"AndroidManifest.xml not found at {manifest_path}")
        return

    with open(manifest_path, 'r', encoding='utf-8') as f:
        content = f.read()

    permissions = [
        'android.permission.INTERNET',
        'android.permission.RECORD_AUDIO',
        'android.permission.MODIFY_AUDIO_SETTINGS',
        'android.permission.POST_NOTIFICATIONS',
        'android.permission.SCHEDULE_EXACT_ALARM',
        'android.permission.USE_EXACT_ALARM',
        'android.permission.USE_FULL_SCREEN_INTENT',
        'android.permission.WAKE_LOCK',
        'android.permission.VIBRATE',
        'android.permission.SYSTEM_ALERT_WINDOW',
        'android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS',
        'android.permission.FOREGROUND_SERVICE',
        'android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK',
        'android.permission.FOREGROUND_SERVICE_MICROPHONE',
    ]

    perms_to_add = []
    for p in permissions:
        if p not in content:
            perms_to_add.append(f'    <uses-permission android:name="{p}" />')

    if perms_to_add:
        insert_text = "\n".join(perms_to_add) + "\n"
        content = re.sub(r'(<application\b)', insert_text + r'\1', content, count=1)

    if 'android:showWhenLocked' not in content:
        content = re.sub(
            r'(<activity[^>]*android:name="\.MainActivity")',
            r'\1\n            android:showWhenLocked="true"\n            android:turnScreenOn="true"',
            content,
            count=1
        )

    if 'android.app.shortcuts' not in content:
        shortcut_meta = (
            '\n            <meta-data\n'
            '                android:name="android.app.shortcuts"\n'
            '                android:resource="@xml/shortcuts" />\n        '
        )
        content = re.sub(r'(</activity>)', shortcut_meta + r'\1', content, count=1)

    if 'RecallAlarmReceiver' not in content:
        components_block = (
            '\n        <receiver\n'
            '            android:name=".RecallAlarmReceiver"\n'
            '            android:exported="false" />\n'
            '        <service\n'
            '            android:name=".RecallAlarmService"\n'
            '            android:exported="false"\n'
            '            android:foregroundServiceType="mediaPlayback" />\n'
            '        <service\n'
            '            android:name=".RecallWakeService"\n'
            '            android:exported="false"\n'
            '            android:foregroundServiceType="microphone" />\n    '
        )
        content = re.sub(r'(</application>)', components_block + r'\1', content, count=1)

    queries_block = """
    <queries>
        <intent>
            <action android:name="android.speech.RecognitionService" />
        </intent>
        <intent>
            <action android:name="android.intent.action.TTS_SERVICE" />
        </intent>
    </queries>
"""

    if '<queries>' not in content:
        content = re.sub(r'(</manifest>)', queries_block.strip() + "\n" + r'\1', content, count=1)

    with open(manifest_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Patched AndroidManifest.xml with alarm service, wake service, full-screen intent, and permissions.")


def generate_splash():
    icon_src = os.path.join('app', 'icons', 'icon-512.png')
    res_dir = os.path.join('android', 'app', 'src', 'main', 'res')
    if not os.path.exists(icon_src) or not os.path.exists(res_dir):
        print("Splash source or Android res dir missing; skipping splash.")
        return
    mark = Image.open(icon_src).convert('RGBA')
    paper = (247, 241, 234, 255)
    sizes = {
        'drawable': (480, 320),
        'drawable-land-mdpi': (480, 320),
        'drawable-land-hdpi': (800, 480),
        'drawable-land-xhdpi': (1280, 720),
        'drawable-land-xxhdpi': (1600, 960),
        'drawable-land-xxxhdpi': (1920, 1280),
        'drawable-port-mdpi': (320, 480),
        'drawable-port-hdpi': (480, 800),
        'drawable-port-xhdpi': (720, 1280),
        'drawable-port-xxhdpi': (960, 1600),
        'drawable-port-xxxhdpi': (1280, 1920),
    }
    for folder, (width, height) in sizes.items():
        target_dir = os.path.join(res_dir, folder)
        os.makedirs(target_dir, exist_ok=True)
        canvas = Image.new('RGBA', (width, height), paper)
        side = int(min(width, height) * 0.34)
        scaled = mark.resize((side, side), Image.Resampling.LANCZOS)
        canvas.paste(scaled, ((width - side) // 2, (height - side) // 2), scaled)
        canvas.save(os.path.join(target_dir, 'splash.png'), 'PNG')
        print(f"Generated splash for {folder}")


def patch_colors():
    color_paths = [
        os.path.join('android', 'app', 'src', 'main', 'res', 'values', 'colors.xml'),
        os.path.join('android', 'app', 'src', 'main', 'res', 'values', 'ic_launcher_background.xml'),
    ]
    patched = False
    for colors_path in color_paths:
        if not os.path.exists(colors_path):
            continue
        with open(colors_path, 'r', encoding='utf-8') as f:
            content = f.read()
        content = re.sub(r'<color name="ic_launcher_background">#[0-9a-fA-F]+</color>',
                         '<color name="ic_launcher_background">#C4624E</color>', content)
        with open(colors_path, 'w', encoding='utf-8') as f:
            f.write(content)
        patched = True
    if patched:
        print("Patched launcher background to Voice Clay.")


def patch_speech_recognition_plugin():
    path = os.path.join(
        'node_modules', '@capacitor-community', 'speech-recognition', 'android', 'src', 'main', 'java',
        'com', 'getcapacitor', 'community', 'speechrecognition', 'SpeechRecognition.java'
    )
    if not os.path.exists(path):
        print('SpeechRecognition plugin source missing; skipping stop() patch.')
        return
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    old_stop = '''    public void stop(final PluginCall call) {
        try {
            stopListening();
        } catch (Exception ex) {
            call.reject(ex.getLocalizedMessage());
        }
    }'''
    new_stop = '''    public void stop(final PluginCall call) {
        try {
            stopListening();
            call.resolve();
        } catch (Exception ex) {
            call.reject(ex.getLocalizedMessage());
        }
    }'''
    if old_stop in content:
        content = content.replace(old_stop, new_stop, 1)
    elif 'stopListening();\n            call.resolve();' not in content:
        print('Could not patch SpeechRecognition.stop().')
        return
    old_error = '''        public void onError(int error) {
            SpeechRecognition.this.stopListening();
            String errorMssg = getErrorText(error);

            if (this.call != null) {
                call.reject(errorMssg);
            }
        }'''
    new_error = '''        public void onError(int error) {
            SpeechRecognition.this.stopListening();
            String errorMssg = getErrorText(error);
            JSObject ret = new JSObject();
            ret.put("status", "stopped");
            SpeechRecognition.this.notifyListeners(LISTENING_EVENT, ret);

            if (this.call != null) {
                call.reject(errorMssg);
            }
        }'''
    if old_error in content:
        content = content.replace(old_error, new_error, 1)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print('Patched SpeechRecognition.stop() so field dictation can start.')


def patch_gradle():
    gradle_path = os.path.join('android', 'app', 'build.gradle')
    if not os.path.exists(gradle_path):
        return

    # Copy persistent debug keystore into android/app so every APK shares the exact same signature
    src_ks = os.path.join('scripts', 'recall-debug.keystore')
    dst_ks = os.path.join('android', 'app', 'recall-debug.keystore')
    has_ks = False
    if os.path.exists(src_ks):
        shutil.copy2(src_ks, dst_ks)
        has_ks = True
        print("Copied persistent recall-debug.keystore into android/app/")

    with open(gradle_path, 'r', encoding='utf-8') as f:
        content = f.read()

    vcode = get_version_code()
    content = re.sub(r'versionCode\s+\d+', f'versionCode {vcode}', content, count=1)
    content = re.sub(r'versionName\s+"[^"]+"', f'versionName "1.{vcode}"', content, count=1)

    if 'archivesBaseName' not in content:
        content = re.sub(r'(defaultConfig\s*\{)', r'\1\n        setProperty("archivesBaseName", "Recall")', content, count=1)

    if has_ks and 'recall-debug.keystore' not in content:
        signing_block = """
    signingConfigs {
        debug {
            storeFile file("recall-debug.keystore")
            storePassword "recall2026"
            keyAlias "recallkey"
            keyPassword "recall2026"
        }
    }
"""
        content = re.sub(r'(buildTypes\s*\{)', signing_block + r'    \1', content, count=1)

    # Add Sherpa-ONNX AAR + Kotlin stdlib + Commons Compress for downloadable offline neural voices
    if 'sherpa-onnx' not in content:
        extra_deps = (
            '\n    implementation files(\'libs/sherpa-onnx-1.13.8.aar\')\n'
            '    implementation "org.jetbrains.kotlin:kotlin-stdlib:1.9.22"\n'
            '    implementation "org.apache.commons:commons-compress:1.26.2"\n'
        )
        content = re.sub(r'(dependencies\s*\{)', r'\1' + extra_deps, content, count=1)

    with open(gradle_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Patched build.gradle (versionCode={vcode}, persistent keystore, Sherpa-ONNX neural TTS, commons-compress).")


if __name__ == '__main__':
    generate_icons()
    generate_splash()
    write_native_java_plugins()
    patch_manifest()
    patch_colors()
    patch_speech_recognition_plugin()
    patch_gradle()
