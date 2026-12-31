import os
import re
import shutil
import subprocess
from PIL import Image, ImageDraw

PACKAGE_NAME = "com.myngian.app"
APP_NAME = "Myngian"
PACKAGE_PATH = os.path.join("android", "app", "src", "main", "java", "com", "myngian", "app")
# Google Cloud web client for Myngian sign-in. Packaged with the Android app.
GOOGLE_WEB_CLIENT_ID = "879375325380-bg872qn0o4lpi7rfg8fjh1gkl0hc84b7.apps.googleusercontent.com"

MAIN_ACTIVITY_JAVA = """package com.myngian.app;

import android.app.KeyguardManager;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.Looper;
import android.view.View;
import android.view.WindowManager;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        keepAliveOnBackgroundFailure();
        registerPlugin(RecallAlarmPlugin.class);
        registerPlugin(RecallGoogleAuthPlugin.class);
        super.onCreate(savedInstanceState);
        fillScreen();
        try {
            handleIncomingIntent(getIntent());
        } catch (Throwable ignored) {}
        try {
            RecallWakeService.ensureRunning(this);
        } catch (Throwable ignored) {}
    }

    @Override
    public void onResume() {
        super.onResume();
        try {
            RecallWakeService.ensureRunning(this);
        } catch (Throwable ignored) {}
    }

    @Override
    public void onStop() {
        try {
            RecallWakeService.resumeAfterActivityGone(this);
        } catch (Throwable ignored) {}
        super.onStop();
    }

    @Override
    public void onDestroy() {
        try {
            RecallWakeService.resumeAfterActivityGone(this);
        } catch (Throwable ignored) {}
        super.onDestroy();
    }

    private void fillScreen() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            getWindow().setDecorFitsSystemWindows(false);
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
            );
        }
        getWindow().setStatusBarColor(Color.TRANSPARENT);
        getWindow().setNavigationBarColor(Color.TRANSPARENT);
        boolean dark = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            android.view.WindowInsetsController controller = getWindow().getInsetsController();
            if (controller != null && !dark) {
                int light = android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                    | android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                controller.setSystemBarsAppearance(light, light);
            }
            return;
        }
        int flags = getWindow().getDecorView().getSystemUiVisibility();
        if (!dark && Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        }
        if (!dark && Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        }
        getWindow().getDecorView().setSystemUiVisibility(flags);
    }

    private void keepAliveOnBackgroundFailure() {
        final Thread.UncaughtExceptionHandler previous = Thread.getDefaultUncaughtExceptionHandler();
        Thread.setDefaultUncaughtExceptionHandler((thread, error) -> {
            if (thread != null && thread != Looper.getMainLooper().getThread()) {
                return;
            }
            if (previous != null) previous.uncaughtException(thread, error);
        });
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        try {
            handleIncomingIntent(intent);
        } catch (Throwable ignored) {}
    }

    private void handleIncomingIntent(Intent intent) {
        if (intent == null) return;
        boolean wakeCapture = intent.getBooleanExtra(RecallWakeService.EXTRA_WAKE_CAPTURE, false);
        if (wakeCapture) {
            applyLockScreenWakeFlags();
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) nm.cancel(RecallWakeService.WAKE_LAUNCH_NOTIF_ID);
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

ALARM_RECEIVER_JAVA = """package com.myngian.app;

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
    public static final String EXTRA_HEADS_UP = "recall_heads_up";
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

ALARM_SERVICE_JAVA = """package com.myngian.app;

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
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.core.app.NotificationCompat;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

public class RecallAlarmService extends Service {

    public static final String ACTION_TRIGGER_ALARM = "com.myngian.app.ACTION_TRIGGER_ALARM";
    public static final String ACTION_STOP_ALARM = "com.myngian.app.ACTION_STOP_ALARM";

    public static volatile boolean isSpeakingNativeAlarm = false;
    public static volatile String currentAlarmReminderId = null;
    private boolean headsUpRun = false;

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
        boolean headsUp = intent.getBooleanExtra(RecallAlarmReceiver.EXTRA_HEADS_UP, false);
        headsUpRun = headsUp;

        if (task == null || task.isEmpty()) task = "Myngian Reminder";
        if (body == null || body.isEmpty()) body = task;
        if (speechText == null || speechText.isEmpty()) speechText = body;
        if (lang == null || lang.isEmpty()) lang = "en-US";

        currentAlarmReminderId = reminderId;
        currentNotifId = (reminderId != null ? reminderId.hashCode() : (int) System.currentTimeMillis()) & 0x7fffffff;
        if (currentNotifId == 0) currentNotifId = 7001;
        if (headsUp) currentNotifId = (currentNotifId ^ 0x51f15e) & 0x7fffffff;

        if (headsUp) {
            Intent openIntent = buildLaunchIntent(reminderId, task, body, null);
            int headsFlags = PendingIntent.FLAG_UPDATE_CURRENT;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) headsFlags |= PendingIntent.FLAG_IMMUTABLE;
            PendingIntent openPi = PendingIntent.getActivity(this, currentNotifId, openIntent, headsFlags);
            Notification headsNote = new NotificationCompat.Builder(this, RecallAlarmReceiver.CHANNEL_ID)
                .setSmallIcon(getApplicationInfo().icon)
                .setContentTitle("Myngian")
                .setContentText(body)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setCategory(NotificationCompat.CATEGORY_REMINDER)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setAutoCancel(true)
                .setContentIntent(openPi)
                .build();
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    startForeground(currentNotifId, headsNote, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
                } else {
                    startForeground(currentNotifId, headsNote);
                }
            } catch (Throwable ignored) {}
            speakImmediately(speechText, lang, rate, pitch, voiceURI, personalityKey);
            return START_NOT_STICKY;
        }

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
            .setContentTitle("Myngian")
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

        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                startForeground(currentNotifId, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
            } else {
                startForeground(currentNotifId, notification);
            }
        } catch (Throwable t) {
            try { startActivity(launchIntent); } catch (Exception ignored) {}
            stopSelf();
            return START_NOT_STICKY;
        }

        // 1. Immediately wake / show MainActivity full-screen
        try {
            startActivity(launchIntent);
        } catch (Exception ignored) {}

        // 2. If Display Over Other Apps is granted and app wasn't already foreground, also show native full-screen overlay takeover
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && Settings.canDrawOverlays(this) && !RecallAlarmPlugin.isAppForeground()) {
            showNativeOverlayTakeover(reminderId, task, body);
        }

        // 3. Pause Wake Word listener if active so it doesn't fight for audio
        RecallWakeService.pauseTemporarily();

        // 4. Speak first so the screen knows native audio has started.
        speakImmediately(speechText, lang, rate, pitch, voiceURI, personalityKey);

        // 5. Notify WebView after speech has begun.
        if (reminderId != null && !reminderId.isEmpty()) {
            RecallAlarmPlugin.dispatchAlarmFired(reminderId, null);
        }

        return START_NOT_STICKY;
    }

    private Intent buildLaunchIntent(String reminderId, String task, String body, String quickAction) {
        Intent i = new Intent(this, MainActivity.class);
        i.setAction("com.myngian.app.ALARM_OPEN_" + currentNotifId + (quickAction != null ? "_" + quickAction : ""));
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
                root.setBackgroundColor(Color.parseColor("#F7F1EA"));
                int pad = (int) (28 * getResources().getDisplayMetrics().density);
                root.setPadding(pad, pad, pad, pad);

                TextView eyebrow = new TextView(this);
                eyebrow.setText("IT'S TIME");
                eyebrow.setTextColor(Color.parseColor("#8E3F34"));
                eyebrow.setTextSize(13f);
                eyebrow.setTypeface(Typeface.DEFAULT_BOLD);
                eyebrow.setGravity(Gravity.CENTER);
                LinearLayout.LayoutParams eLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
                eLp.topMargin = (int) (18 * getResources().getDisplayMetrics().density);
                eyebrow.setLayoutParams(eLp);
                root.addView(eyebrow);

                TextView title = new TextView(this);
                title.setText(task);
                title.setTextColor(Color.parseColor("#241C19"));
                title.setTextSize(28f);
                title.setTypeface(Typeface.SERIF, Typeface.BOLD);
                title.setGravity(Gravity.CENTER);
                LinearLayout.LayoutParams tLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
                tLp.topMargin = (int) (14 * getResources().getDisplayMetrics().density);
                title.setLayoutParams(tLp);
                root.addView(title);

                TextView sub = new TextView(this);
                sub.setText(body);
                sub.setTextColor(Color.parseColor("#6B5E58"));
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

                Button doneBtn = makePillButton("Done", "#8E3F34", "#FFFFFF");
                doneBtn.setOnClickListener(v -> {
                    removeOverlayView();
                    try { startActivity(buildLaunchIntent(reminderId, task, body, "done")); } catch (Exception ignored) {}
                    stopActiveAlarm(this);
                });

                Button snoozeBtn = makePillButton("Snooze 10m", "#FBF6F1", "#241C19");
                snoozeBtn.setOnClickListener(v -> {
                    removeOverlayView();
                    try { startActivity(buildLaunchIntent(reminderId, task, body, "snooze")); } catch (Exception ignored) {}
                    stopActiveAlarm(this);
                });

                Button openBtn = makePillButton("Open", "#FBF6F1", "#241C19");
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
        if (!"#8E3F34".equals(bgHex)) {
            gd.setStroke((int) (1 * getResources().getDisplayMetrics().density), Color.parseColor("#E7D9D2"));
        }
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

    private void ensureAlarmVolume() {
        if (audioManager == null) return;
        try {
            int max = audioManager.getStreamMaxVolume(AudioManager.STREAM_ALARM);
            int cur = audioManager.getStreamVolume(AudioManager.STREAM_ALARM);
            if (max > 0 && cur <= 0) {
                audioManager.setStreamVolume(AudioManager.STREAM_ALARM, Math.max(1, (max * 2) / 3), 0);
            }
        } catch (Exception ignored) {}
    }

    private void speakImmediately(String text, String lang, float rate, float pitch, String voiceURI, String personalityKey) {
        isSpeakingNativeAlarm = true;
        requestAlarmFocus();
        ensureAlarmVolume();

        RecallNeuralTts neural = RecallNeuralTts.getInstance(this);
        if (personalityKey != null && !personalityKey.isEmpty()
                && lang != null && lang.toLowerCase().startsWith("en")
                && neural.isVoiceReady(personalityKey)) {
            neural.speakAsync(personalityKey, text, rate, true, () -> {
                if (neural.didSpeak()) {
                    finishAlarmSpeech();
                    return;
                }
                speakWithDeviceVoice(text, lang, rate, pitch, voiceURI);
            });
            return;
        }

        speakWithDeviceVoice(text, lang, rate, pitch, voiceURI);
    }

    private void speakWithDeviceVoice(String text, String lang, float rate, float pitch, String voiceURI) {
        serviceTts = new TextToSpeech(getApplicationContext(), status -> {
            if (status != TextToSpeech.SUCCESS || serviceTts == null) {
                finishAlarmSpeech();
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
        if (headsUpRun) {
            headsUpRun = false;
            try { stopForeground(true); } catch (Exception ignored) {}
            stopSelf();
        }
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

NEURAL_TTS_JAVA = """package com.myngian.app;

import android.content.Context;
import android.content.res.AssetManager;
import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioTrack;
import com.k2fsa.sherpa.onnx.GeneratedAudio;
import com.k2fsa.sherpa.onnx.OfflineTts;
import com.k2fsa.sherpa.onnx.OfflineTtsConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsModelConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsVitsModelConfig;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;

public class RecallNeuralTts {

    private static volatile RecallNeuralTts INSTANCE;
    private final Context appContext;
    private final ExecutorService synthExecutor = Executors.newSingleThreadExecutor();
    private final Map<String, OfflineTts> loadedEngines = new HashMap<>();
    private final AtomicInteger playGeneration = new AtomicInteger(0);
    private volatile AudioTrack currentTrack = null;

    private RecallNeuralTts(Context ctx) {
        this.appContext = ctx.getApplicationContext();
        clearStaleLoadMarkers();
    }

    private void clearStaleLoadMarkers() {
        File[] files = appContext.getFilesDir().listFiles();
        if (files == null) return;
        for (File file : files) {
            if (file != null && file.getName().startsWith("tts-loading-")) {
                String key = file.getName().substring("tts-loading-".length());
                try { crashMarker(key).createNewFile(); } catch (Exception ignored) {}
                try { file.delete(); } catch (Exception ignored) {}
            }
        }
    }

    private File crashMarker(String voiceKey) {
        return new File(appContext.getFilesDir(), "tts-crash-" + voiceKey);
    }

    public boolean hasEngine(String voiceKey) {
        if (voiceKey == null || voiceKey.isEmpty()) return false;
        synchronized (loadedEngines) {
            return loadedEngines.get(voiceKey) != null;
        }
    }

    private void ensureAudible(boolean overrideAudio) {
        try {
            AudioManager audioManager = (AudioManager) appContext.getSystemService(Context.AUDIO_SERVICE);
            if (audioManager == null) return;
            int stream = overrideAudio ? AudioManager.STREAM_ALARM : AudioManager.STREAM_MUSIC;
            int max = audioManager.getStreamMaxVolume(stream);
            int cur = audioManager.getStreamVolume(stream);
            if (max > 0 && cur <= 0) {
                audioManager.setStreamVolume(stream, Math.max(1, (max * 2) / 3), 0);
            }
        } catch (Exception ignored) {}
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

    private boolean assetExists(String path) {
        try (InputStream in = appContext.getAssets().open(path)) {
            return in != null;
        } catch (Exception e) {
            return false;
        }
    }

    public boolean isVoiceReady(String voiceKey) {
        if (voiceKey == null || voiceKey.isEmpty()) return false;
        return assetExists("voices/" + voiceKey + "/model.onnx")
            && assetExists("voices/" + voiceKey + "/tokens.txt")
            && assetExists("voices/espeak-ng-data/en_dict");
    }

    private File voicesDir() {
        return new File(appContext.getFilesDir(), "voices");
    }

    private boolean copyAssetFile(String assetPath, File dest) {
        File parent = dest.getParentFile();
        if (parent != null && !parent.exists() && !parent.mkdirs()) return false;
        if (dest.exists() && dest.length() > 0) return true;
        File tmp = new File(dest.getAbsolutePath() + ".tmp");
        try (InputStream in = appContext.getAssets().open(assetPath);
             FileOutputStream out = new FileOutputStream(tmp)) {
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            out.flush();
        } catch (Exception e) {
            try { tmp.delete(); } catch (Exception ignored) {}
            return false;
        }
        if (dest.exists() && !dest.delete()) return false;
        return tmp.renameTo(dest);
    }

    private boolean copyAssetDir(String assetDir, File destDir) {
        try {
            String[] kids = appContext.getAssets().list(assetDir);
            if (kids == null) return false;
            if (!destDir.exists() && !destDir.mkdirs()) return false;
            for (String kid : kids) {
                String childAsset = assetDir + "/" + kid;
                File childDest = new File(destDir, kid);
                String[] nested = appContext.getAssets().list(childAsset);
                if (nested != null && nested.length > 0) {
                    if (!copyAssetDir(childAsset, childDest)) return false;
                } else if (!copyAssetFile(childAsset, childDest)) {
                    return false;
                }
            }
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    private boolean ensureVoiceFiles(String voiceKey) {
        File root = voicesDir();
        File model = new File(root, voiceKey + "/model.onnx");
        File tokens = new File(root, voiceKey + "/tokens.txt");
        File dict = new File(root, "espeak-ng-data/en_dict");
        if (model.exists() && model.length() > 0 && tokens.exists() && dict.exists()) return true;
        if (!copyAssetFile("voices/" + voiceKey + "/model.onnx", model)) return false;
        if (!copyAssetFile("voices/" + voiceKey + "/tokens.txt", tokens)) return false;
        if (!dict.exists() && !copyAssetDir("voices/espeak-ng-data", new File(root, "espeak-ng-data"))) return false;
        return model.exists() && tokens.exists() && dict.exists();
    }

    public boolean isVoiceDownloaded(String voiceKey) {
        return isVoiceReady(voiceKey);
    }

    public void warmAsync(String voiceKey) {
        final String key = (voiceKey == null || voiceKey.isEmpty()) ? "warm" : voiceKey;
        synthExecutor.execute(() -> {
            try {
                ensureVoiceFiles(key);
                getOrLoadEngine(key);
            } catch (Throwable ignored) {}
        });
    }

    public boolean isEngineReady(String voiceKey) {
        if (voiceKey == null || voiceKey.isEmpty()) return false;
        synchronized (loadedEngines) {
            return loadedEngines.get(voiceKey) != null;
        }
    }

    private File loadMarker(String voiceKey) {
        return new File(appContext.getFilesDir(), "tts-loading-" + voiceKey);
    }

    private void releaseEnginesExcept(String keepKey) {
        synchronized (loadedEngines) {
            java.util.Iterator<Map.Entry<String, OfflineTts>> it = loadedEngines.entrySet().iterator();
            while (it.hasNext()) {
                Map.Entry<String, OfflineTts> entry = it.next();
                if (keepKey != null && keepKey.equals(entry.getKey())) continue;
                try { entry.getValue().release(); } catch (Throwable ignored) {}
                it.remove();
            }
        }
    }

    private OfflineTts getOrLoadEngine(String voiceKey) {
        synchronized (loadedEngines) {
            OfflineTts cached = loadedEngines.get(voiceKey);
            if (cached != null) {
                releaseEnginesExcept(voiceKey);
                return cached;
            }
        }
        // Keep one packed engine in memory. Holding every voice at once can
        // exhaust the phone and close the app when the user picks another voice.
        releaseEnginesExcept(voiceKey);
        if (crashMarker(voiceKey).exists()) return null;
        if (!isVoiceReady(voiceKey) || !ensureVoiceFiles(voiceKey)) return null;

        File root = voicesDir();
        OfflineTtsVitsModelConfig vits = new OfflineTtsVitsModelConfig();
        vits.setModel(new File(root, voiceKey + "/model.onnx").getAbsolutePath());
        vits.setLexicon("");
        vits.setTokens(new File(root, voiceKey + "/tokens.txt").getAbsolutePath());
        vits.setDataDir(new File(root, "espeak-ng-data").getAbsolutePath());
        vits.setDictDir("");
        vits.setNoiseScale(0.667f);
        vits.setNoiseScaleW(0.8f);
        vits.setLengthScale(1.0f);

        OfflineTtsModelConfig modelConfig = new OfflineTtsModelConfig();
        modelConfig.setVits(vits);
        modelConfig.setNumThreads(4);
        modelConfig.setDebug(false);
        modelConfig.setProvider("cpu");

        OfflineTtsConfig config = new OfflineTtsConfig();
        config.setModel(modelConfig);
        config.setRuleFsts("");
        config.setRuleFars("");

        File marker = loadMarker(voiceKey);
        // A leftover marker from an earlier launch must not skip the packed voice.
        if (marker.exists()) {
            try { marker.delete(); } catch (Exception ignored) {}
        }
        OfflineTts engine;
        try {
            try { marker.createNewFile(); } catch (Exception ignored) {}
            engine = new OfflineTts(null, config);
        } catch (Throwable t) {
            try { marker.delete(); } catch (Exception ignored) {}
            return null;
        }
        try { marker.delete(); } catch (Exception ignored) {}
        synchronized (loadedEngines) {
            OfflineTts raced = loadedEngines.get(voiceKey);
            if (raced != null) {
                try { engine.release(); } catch (Exception ignored) {}
                return raced;
            }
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

    private short[] toPcm(float[] samples) {
        short[] pcm = new short[samples.length];
        for (int i = 0; i < samples.length; i++) {
            float s = Math.max(-1.0f, Math.min(1.0f, samples[i]));
            pcm[i] = (short) (s * 32767.0f);
        }
        return pcm;
    }

    private AudioTrack openTrack(int sampleRate, boolean overrideAudio) {
        int minBuf = AudioTrack.getMinBufferSize(sampleRate, AudioFormat.CHANNEL_OUT_MONO, AudioFormat.ENCODING_PCM_16BIT);
        int bufSize = Math.max(minBuf, sampleRate / 5);
        AudioAttributes attrs = new AudioAttributes.Builder()
            .setUsage(overrideAudio ? AudioAttributes.USAGE_ALARM : AudioAttributes.USAGE_MEDIA)
            .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
            .build();
        AudioFormat format = new AudioFormat.Builder()
            .setSampleRate(sampleRate)
            .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
            .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
            .build();
        return new AudioTrack(attrs, format, bufSize, AudioTrack.MODE_STREAM, android.media.AudioManager.AUDIO_SESSION_ID_GENERATE);
    }

    private volatile boolean lastSpoke = false;

    public boolean didSpeak() {
        return lastSpoke;
    }

    public void speakAsync(String voiceKey, String text, float speed, boolean overrideAudio, Runnable onDone) {
        stop();
        lastSpoke = false;
        final int gen = playGeneration.incrementAndGet();
        synthExecutor.execute(() -> {
            AudioTrack track = null;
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
                int sampleRate = engine.sampleRate();
                if (sampleRate <= 0) sampleRate = 22050;
                ensureAudible(overrideAudio);
                track = openTrack(sampleRate, overrideAudio);
                currentTrack = track;
                final AudioTrack playing = track;
                playing.play();
                final int[] written = new int[] { 0 };
                final boolean[] started = new boolean[] { false };

                engine.generateWithCallback(text, 0, safeSpeed, samples -> {
                    if (gen != playGeneration.get() || samples == null || samples.length == 0) {
                        return 0;
                    }
                    short[] pcm = toPcm(samples);
                    playing.write(pcm, 0, pcm.length);
                    written[0] += pcm.length;
                    started[0] = true;
                    return 1;
                });

                if (gen != playGeneration.get()) {
                    if (onDone != null) onDone.run();
                    return;
                }

                if (!started[0]) {
                    GeneratedAudio audio = engine.generate(text, 0, safeSpeed);
                    if (audio != null && audio.getSamples() != null && audio.getSamples().length > 0) {
                        short[] pcm = toPcm(audio.getSamples());
                        playing.write(pcm, 0, pcm.length);
                        written[0] += pcm.length;
                        started[0] = true;
                    }
                }

                while (gen == playGeneration.get() && started[0] && playing.getPlaybackHeadPosition() < written[0]) {
                    try { Thread.sleep(20); } catch (InterruptedException ignored) { break; }
                }
                lastSpoke = started[0] && written[0] > 0;
            } catch (Throwable ignored) {
                lastSpoke = false;
            } finally {
                if (track != null && currentTrack == track) {
                    currentTrack = null;
                    try { track.stop(); track.release(); } catch (Exception ignored) {}
                } else if (track != null) {
                    try { track.release(); } catch (Exception ignored) {}
                }
            }
            if (onDone != null) onDone.run();
        });
    }
}
"""

WAKE_SERVICE_JAVA = """package com.myngian.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.content.SharedPreferences;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.provider.Settings;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import androidx.core.app.NotificationCompat;
import androidx.core.content.ContextCompat;
import java.util.ArrayList;
import java.util.Locale;

public class RecallWakeService extends Service {

    public static final String APP_NAME = "__APP_NAME__";
    public static final String WAKE_CHANNEL_ID = "recall_wake_channel_v1";
    public static final String WAKE_LAUNCH_CHANNEL_ID = "recall_wake_launch_v2";
    public static final String EXTRA_WAKE_CAPTURE = "recall_wake_capture";
    public static final int WAKE_NOTIF_ID = 7999;
    public static final int WAKE_LAUNCH_NOTIF_ID = 8000;
    private static final String PREFS = "recall_voice_wake";
    private static final String PREF_ENABLED = "enabled";

    private static volatile boolean running = false;
    private static volatile boolean paused = false;
    private static volatile boolean userStopped = false;
    private static volatile int pauseHolds = 0;
    private static volatile RecallWakeService activeService = null;

    private SpeechRecognizer recognizer = null;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private long lastWakeAt = 0L;
    private PowerManager.WakeLock wakeLock = null;
    private final Runnable watchdog = new Runnable() {
        @Override
        public void run() {
            if (!running) return;
            if (!paused && recognizer == null) {
                startListeningInternal();
            }
            mainHandler.postDelayed(this, 6000);
        }
    };

    public static boolean isRunning() {
        return running;
    }

    public static boolean isEnabled(Context ctx) {
        if (ctx == null) return false;
        try {
            SharedPreferences prefs = ctx.getApplicationContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            return prefs.getBoolean(PREF_ENABLED, false);
        } catch (Exception e) {
            return false;
        }
    }

    public static void setEnabled(Context ctx, boolean enabled) {
        if (ctx == null) return;
        userStopped = !enabled;
        try {
            ctx.getApplicationContext()
                .getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                .edit()
                .putBoolean(PREF_ENABLED, enabled)
                .apply();
        } catch (Exception ignored) {}
    }

    public static void ensureRunning(Context ctx) {
        if (ctx == null || !isEnabled(ctx)) return;
        if (running && activeService != null) return;
        try {
            Context app = ctx.getApplicationContext();
            Intent svc = new Intent(app, RecallWakeService.class);
            ContextCompat.startForegroundService(app, svc);
        } catch (Exception ignored) {}
    }

    public static void pauseTemporarily() {
        pauseHolds++;
        paused = true;
        RecallWakeService svc = activeService;
        if (svc != null) {
            svc.mainHandler.post(svc::stopListeningInternal);
        }
    }

    public static void resumeIfEnabled() {
        if (pauseHolds > 0) pauseHolds--;
        if (pauseHolds > 0) return;
        paused = false;
        RecallWakeService svc = activeService;
        if (svc != null && running) {
            svc.mainHandler.postDelayed(svc::startListeningInternal, 700);
            return;
        }
        if (svc != null) {
            ensureRunning(svc);
        }
    }

    public static void resumeAfterActivityGone(Context ctx) {
        if (!isEnabled(ctx)) return;
        pauseHolds = 0;
        paused = false;
        ensureRunning(ctx);
        RecallWakeService svc = activeService;
        if (svc == null) return;
        try {
            if (RecallAlarmService.isSpeakingNativeAlarm) return;
        } catch (Throwable ignored) {}
        svc.mainHandler.postDelayed(() -> {
            if (running && pauseHolds == 0) {
                paused = false;
                svc.startListeningInternal();
            }
        }, 400);
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (userStopped || !isEnabled(this)) {
            running = false;
            paused = true;
            stopSelf();
            return START_NOT_STICKY;
        }

        boolean alreadyRunning = running && activeService == this;
        activeService = this;
        running = true;
        userStopped = false;
        if (!alreadyRunning) {
            paused = false;
            pauseHolds = 0;
        }

        ensureChannel();
        Intent openIntent = new Intent(this, MainActivity.class);
        openIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) piFlags |= PendingIntent.FLAG_IMMUTABLE;
        PendingIntent pi = PendingIntent.getActivity(this, WAKE_NOTIF_ID, openIntent, piFlags);

        Notification notif = new NotificationCompat.Builder(this, WAKE_CHANNEL_ID)
            .setSmallIcon(getApplicationInfo().icon)
            .setContentTitle(APP_NAME + " Voice Wake Active")
            .setContentText("Say Hey " + APP_NAME + " anytime to open and add a reminder")
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .setOngoing(true)
            .setContentIntent(pi)
            .build();

        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                startForeground(WAKE_NOTIF_ID, notif, ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE);
            } else {
                startForeground(WAKE_NOTIF_ID, notif);
            }
        } catch (Throwable t) {
            running = false;
            paused = true;
            stopSelf();
            return START_NOT_STICKY;
        }

        mainHandler.removeCallbacks(watchdog);
        if (!paused && (!alreadyRunning || recognizer == null)) {
            mainHandler.post(this::startListeningInternal);
        }
        mainHandler.postDelayed(watchdog, 6000);
        return START_STICKY;
    }

    private void ensureChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;
            if (nm.getNotificationChannel(WAKE_CHANNEL_ID) == null) {
                NotificationChannel ch = new NotificationChannel(WAKE_CHANNEL_ID, APP_NAME + " Voice Wake", NotificationManager.IMPORTANCE_LOW);
                ch.setDescription("Listens for Hey " + APP_NAME + " so you can open " + APP_NAME + " hands-free");
                ch.setSound(null, null);
                nm.createNotificationChannel(ch);
            }
            if (nm.getNotificationChannel(WAKE_LAUNCH_CHANNEL_ID) == null) {
                NotificationChannel launch = new NotificationChannel(WAKE_LAUNCH_CHANNEL_ID, APP_NAME + " Voice Open", NotificationManager.IMPORTANCE_MAX);
                launch.setDescription("Opens " + APP_NAME + " when you say Hey " + APP_NAME + " or Open " + APP_NAME);
                launch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
                nm.createNotificationChannel(launch);
            }
        }
    }

    private void startListeningInternal() {
        if (!running || paused) return;
        try {
            stopListeningInternal();
            if (!SpeechRecognizer.isRecognitionAvailable(this)) {
                mainHandler.postDelayed(this::startListeningInternal, 2500);
                return;
            }
            recognizer = SpeechRecognizer.createSpeechRecognizer(this);
            recognizer.setRecognitionListener(new RecognitionListener() {
                @Override public void onReadyForSpeech(Bundle params) {}
                @Override public void onBeginningOfSpeech() {}
                @Override public void onRmsChanged(float rmsdB) {}
                @Override public void onBufferReceived(byte[] buffer) {}
                @Override public void onEndOfSpeech() {}

                @Override
                public void onError(int error) {
                    stopListeningInternal();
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
            recIntent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "en-US");
            recIntent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, "en-US");
            recIntent.putExtra(RecognizerIntent.EXTRA_ONLY_RETURN_LANGUAGE_PREFERENCE, false);
            recIntent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
            recIntent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 8);
            recIntent.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getPackageName());
            recIntent.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 1800);
            recIntent.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 1800);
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
            if (matchesWakePhrase(m)) {
                long now = System.currentTimeMillis();
                if (now - lastWakeAt < 3500L) return;
                lastWakeAt = now;
                triggerOpenRecall();
                break;
            }
        }
    }

    private boolean matchesWakePhrase(String raw) {
        if (raw == null) return false;
        String low = raw.toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]+", " ").trim().replaceAll(" +", " ");
        if (low.isEmpty()) return false;
        String compact = low.replace(" ", "");
        String brand = APP_NAME.toLowerCase(Locale.ROOT);
        String brandSpaced = APP_NAME.replaceAll("([a-z])([A-Z])", "$1 $2").toLowerCase(Locale.ROOT);
        String brandCompact = brand.replace(" ", "");
        String brandSpacedCompact = brandSpaced.replace(" ", "");
        boolean named = compact.contains(brandCompact) || compact.contains(brandSpacedCompact) || low.contains(brandSpaced)
            || heardBrandAlias(compact, low);
        boolean recall = compact.contains("recall");
        boolean saidGently = compact.contains("saidgently");
        if (!named && !recall && !saidGently) return false;
        if (low.contains("hey") || low.contains("open") || low.contains("okay") || low.contains("ok") || low.contains("hi")) return true;
        return low.equals(brand) || low.equals(brandSpaced) || compact.equals(brandCompact) || compact.equals("recall")
            || compact.equals("saidgently")
            || low.startsWith(brand + " ") || low.startsWith(brandSpaced + " ") || low.startsWith("recall ")
            || low.startsWith("saidgently ") || low.startsWith("said gently ");
    }

    private boolean heardBrandAlias(String compact, String low) {
        String[] aliases = {
            "myngian", "mingian", "minion", "mignon", "minyan", "mingan", "mingen", "mingyan",
            "minjian", "mygian", "mingin", "myengine", "myonion", "meangin", "mygin", "mingion"
        };
        for (String alias : aliases) {
            if (compact.contains(alias)) return true;
        }
        return low.contains("my engine") || low.contains("my onion") || low.contains("mean gin")
            || low.contains("ming ian") || low.contains("min gian") || low.contains("my gian");
    }

    private Intent wakeLaunchIntent() {
        Intent launch = new Intent(this, MainActivity.class);
        launch.putExtra(EXTRA_WAKE_CAPTURE, true);
        launch.addFlags(
            Intent.FLAG_ACTIVITY_NEW_TASK |
            Intent.FLAG_ACTIVITY_SINGLE_TOP |
            Intent.FLAG_ACTIVITY_CLEAR_TOP |
            Intent.FLAG_ACTIVITY_REORDER_TO_FRONT
        );
        return launch;
    }

    private void acquireScreenWakeLock() {
        try {
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            if (pm == null) return;
            if (wakeLock != null && wakeLock.isHeld()) return;
            wakeLock = pm.newWakeLock(
                PowerManager.SCREEN_BRIGHT_WAKE_LOCK | PowerManager.ACQUIRE_CAUSES_WAKEUP | PowerManager.ON_AFTER_RELEASE,
                "Recall:VoiceWakeOpen"
            );
            wakeLock.acquire(8000);
        } catch (Exception ignored) {}
    }

    private void showWakeLaunchNotification(Intent launch) {
        try {
            ensureChannel();
            int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) piFlags |= PendingIntent.FLAG_IMMUTABLE;
            PendingIntent pi = PendingIntent.getActivity(this, WAKE_LAUNCH_NOTIF_ID, launch, piFlags);
            Notification notif = new NotificationCompat.Builder(this, WAKE_LAUNCH_CHANNEL_ID)
                .setSmallIcon(getApplicationInfo().icon)
                .setContentTitle(APP_NAME)
                .setContentText("Opening voice capture")
                .setPriority(NotificationCompat.PRIORITY_MAX)
                .setCategory(NotificationCompat.CATEGORY_ALARM)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setAutoCancel(true)
                .setContentIntent(pi)
                .setFullScreenIntent(pi, true)
                .build();
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) nm.notify(WAKE_LAUNCH_NOTIF_ID, notif);
        } catch (Exception ignored) {}
    }

    private void bringAppForward(Intent launch) {
        try { startActivity(launch); } catch (Exception ignored) {}
        boolean overlayOk = Build.VERSION.SDK_INT < Build.VERSION_CODES.M || Settings.canDrawOverlays(this);
        if (!overlayOk) return;
        try {
            int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) piFlags |= PendingIntent.FLAG_IMMUTABLE;
            PendingIntent pi = PendingIntent.getActivity(this, WAKE_LAUNCH_NOTIF_ID + 1, launch, piFlags);
            pi.send();
        } catch (Exception ignored) {}
        try { startActivity(launch); } catch (Exception ignored) {}
    }

    private void triggerOpenRecall() {
        pauseTemporarily();
        acquireScreenWakeLock();
        Intent launch = wakeLaunchIntent();
        showWakeLaunchNotification(launch);
        bringAppForward(launch);
        mainHandler.postDelayed(() -> bringAppForward(wakeLaunchIntent()), 350);
        RecallAlarmPlugin.dispatchVoiceWakeTriggered();
        mainHandler.postDelayed(() -> {
            if (isEnabled(this)) resumeIfEnabled();
        }, 4500);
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
    public void onTaskRemoved(Intent rootIntent) {
        if (isEnabled(this) && !userStopped) {
            try {
                Context app = getApplicationContext();
                Intent restart = new Intent(app, RecallWakeService.class);
                ContextCompat.startForegroundService(app, restart);
            } catch (Exception ignored) {}
        }
        super.onTaskRemoved(rootIntent);
    }

    @Override
    public void onDestroy() {
        boolean shouldRestart = isEnabled(getApplicationContext()) && !userStopped;
        running = false;
        paused = true;
        pauseHolds = 0;
        activeService = null;
        mainHandler.removeCallbacksAndMessages(null);
        stopListeningInternal();
        super.onDestroy();
        if (shouldRestart) {
            try {
                Context app = getApplicationContext();
                Intent restart = new Intent(app, RecallWakeService.class);
                ContextCompat.startForegroundService(app, restart);
            } catch (Exception ignored) {}
        }
    }
}
"""

ALARM_PLUGIN_JAVA = """package com.myngian.app;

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
    private volatile Object[] pendingSpeak = null;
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

    public static boolean isVoiceWakePending() {
        return pendingVoiceWake;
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
        try {
            RecallAlarmService.ensureAlarmChannel(getContext());
            initTtsEngine();
        } catch (Throwable ignored) {}
        try {
            if (RecallWakeService.isRunning()) {
                RecallWakeService.setEnabled(getContext(), true);
            }
            RecallWakeService.ensureRunning(getContext());
        } catch (Throwable ignored) {}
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
            flushPendingSpeak();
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

    private void ensureSpeechVolume(boolean overrideAudio) {
        if (audioManager == null) return;
        try {
            int stream = overrideAudio ? AudioManager.STREAM_ALARM : AudioManager.STREAM_MUSIC;
            int max = audioManager.getStreamMaxVolume(stream);
            int cur = audioManager.getStreamVolume(stream);
            if (max > 0 && cur <= 0) {
                audioManager.setStreamVolume(stream, Math.max(1, (max * 2) / 3), 0);
            }
        } catch (Exception ignored) {}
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
        long when = readEpochMs(call, "when");
        String task = call.getString("task", "Myngian Reminder");
        String body = call.getString("body", task);
        String speechText = call.getString("speechText", body);
        String lang = call.getString("lang", "en-US");
        Float rate = call.getFloat("rate", 1.0f);
        Float pitch = call.getFloat("pitch", 1.0f);
        String voiceURI = call.getString("voiceURI", "");
        String personalityKey = call.getString("personalityKey", "warm");
        long headsUpWhen = readEpochMs(call, "headsUpWhen");
        String headsUpSpeech = call.getString("headsUpSpeech", "");
        String headsUpBody = call.getString("headsUpBody", "");

        if (id == null || id.isEmpty() || when <= 0L) {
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
        intent.setAction("com.myngian.app.ALARM_" + reqCode);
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

        setExactAlarm(am, when, alarmPi, showPi);

        cancelHeadsUp(ctx, id);
        if (headsUpWhen > System.currentTimeMillis() && headsUpWhen < when) {
            scheduleHeadsUp(ctx, id, headsUpWhen, task, headsUpBody, headsUpSpeech, lang, rate, pitch, voiceURI, personalityKey);
        }

        JSObject res = new JSObject();
        res.put("scheduled", true);
        call.resolve(res);
    }

    private int headsUpReqCode(String id) {
        int code = (id + ":soon").hashCode() & 0x7fffffff;
        return code == 0 ? 7002 : code;
    }

    private void cancelHeadsUp(Context ctx, String id) {
        int reqCode = headsUpReqCode(id);
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am != null) {
            Intent intent = new Intent(ctx, RecallAlarmReceiver.class);
            intent.setAction("com.myngian.app.HEADS_" + reqCode);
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
    }

    private void scheduleHeadsUp(Context ctx, String id, long when, String task, String body, String speechText, String lang, Float rate, Float pitch, String voiceURI, String personalityKey) {
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        int reqCode = headsUpReqCode(id);
        Intent intent = new Intent(ctx, RecallAlarmReceiver.class);
        intent.setAction("com.myngian.app.HEADS_" + reqCode);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_ID, id);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_TASK, task);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_BODY, body == null || body.isEmpty() ? task : body);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_SPEECH, speechText == null || speechText.isEmpty() ? task : speechText);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_LANG, lang);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_RATE, rate != null ? rate : 1.0f);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_PITCH, pitch != null ? pitch : 1.0f);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_VOICE_URI, voiceURI);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_PERSONALITY, personalityKey);
        intent.putExtra(RecallAlarmReceiver.EXTRA_HEADS_UP, true);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) piFlags |= PendingIntent.FLAG_IMMUTABLE;
        PendingIntent pi = PendingIntent.getBroadcast(ctx, reqCode, intent, piFlags);
        setExactAlarm(am, when, pi, null);
    }

    private long readEpochMs(PluginCall call, String key) {
        Long asLong = call.getLong(key, 0L);
        if (asLong != null && asLong > 0L) return asLong;
        Double asDouble = call.getDouble(key, 0d);
        if (asDouble != null && asDouble > 0d) return asDouble.longValue();
        String asText = call.getString(key, "");
        if (asText != null && !asText.isEmpty()) {
            try { return Long.parseLong(asText); } catch (Exception ignored) {}
        }
        return 0L;
    }

    private void setExactAlarm(AlarmManager am, long when, PendingIntent pi, PendingIntent showPi) {
        if (am == null || pi == null) return;
        try {
            if (showPi != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                AlarmManager.AlarmClockInfo info = new AlarmManager.AlarmClockInfo(when, showPi);
                am.setAlarmClock(info, pi);
                return;
            }
        } catch (Exception ignored) {}
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, pi);
            } else {
                am.setExact(AlarmManager.RTC_WAKEUP, when, pi);
            }
        } catch (Exception exactFail) {
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, pi);
                } else {
                    am.set(AlarmManager.RTC_WAKEUP, when, pi);
                }
            } catch (Exception ignored) {}
        }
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
            intent.setAction("com.myngian.app.ALARM_" + reqCode);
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
        cancelHeadsUp(ctx, id);
        call.resolve();
    }

    @PluginMethod
    public void ackVoiceWake(PluginCall call) {
        pendingVoiceWake = false;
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
        try {
            speakAlarmInner(call);
        } catch (Throwable t) {
            try {
                String text = call.getString("text", "");
                String lang = call.getString("lang", "en-US");
                Float rate = call.getFloat("rate", 1.0f);
                Float pitch = call.getFloat("pitch", 1.0f);
                String voiceURI = call.getString("voiceURI", "");
                Boolean overrideAudio = call.getBoolean("overrideAudio", false);
                if (tts == null) initTtsEngine();
                if (ttsReady) {
                    performSpeak(call, text, lang, rate != null ? rate : 1.0f, pitch != null ? pitch : 1.0f, voiceURI, Boolean.TRUE.equals(overrideAudio));
                    return;
                }
            } catch (Throwable ignored) {}
            JSObject res = new JSObject();
            res.put("completed", false);
            call.resolve(res);
        }
    }

    private void speakAlarmInner(PluginCall call) {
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

        // Speak with a packed voice only after it has loaded. Loading it during
        // a language or voice tap can close the app on some phones.
        RecallNeuralTts neural = RecallNeuralTts.getInstance(getContext());
        if (personalityKey != null && !personalityKey.isEmpty()
                && lang != null && lang.toLowerCase().startsWith("en")
                && neural.hasEngine(personalityKey)) {
            try { if (tts != null) tts.stop(); } catch (Exception ignored) {}
            requestAudioFocus(safeOverride);
            ensureSpeechVolume(safeOverride);
            neural.speakAsync(personalityKey, text, safeRate, safeOverride, () -> {
                if (neural.didSpeak()) {
                    abandonAudioFocus();
                    JSObject res = new JSObject();
                    res.put("completed", true);
                    res.put("engine", "neural");
                    call.resolve(res);
                    return;
                }
                abandonAudioFocus();
                if (tts == null) initTtsEngine();
                if (!ttsReady) {
                    pendingSpeak = new Object[] { call, text, lang, safeRate, safePitch, voiceURI, safeOverride };
                    return;
                }
                performSpeak(call, text, lang, safeRate, safePitch, voiceURI, safeOverride);
            });
            return;
        }

        if (personalityKey != null && !personalityKey.isEmpty()
                && lang != null && lang.toLowerCase().startsWith("en")) {
            try { neural.warmAsync(personalityKey); } catch (Throwable ignored) {}
        }

        // 2. Fallback to pre-warmed local Android TextToSpeech
        if (tts == null) initTtsEngine();
        if (!ttsReady) {
            pendingSpeak = new Object[] { call, text, lang, safeRate, safePitch, voiceURI, safeOverride };
            return;
        }
        performSpeak(call, text, lang, safeRate, safePitch, voiceURI, safeOverride);
    }


    private void flushPendingSpeak() {
        Object[] pending = pendingSpeak;
        pendingSpeak = null;
        if (pending == null) return;
        performSpeak((PluginCall) pending[0], (String) pending[1], (String) pending[2], (Float) pending[3], (Float) pending[4], (String) pending[5], (Boolean) pending[6]);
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
            ensureSpeechVolume(overrideAudio);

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


    @PluginMethod
    public void warmVoice(PluginCall call) {
        try {
            String voiceKey = call.getString("voiceKey", "warm");
            RecallNeuralTts.getInstance(getContext()).warmAsync(voiceKey);
        } catch (Throwable ignored) {}
        JSObject res = new JSObject();
        res.put("warming", true);
        call.resolve(res);
    }

    /* ---------- Packed offline neural voices ---------- */
    @PluginMethod
    public void getVoicePacksStatus(PluginCall call) {
        String[] keys = new String[]{"warm", "buttery", "airy", "bold", "mellow"};
        RecallNeuralTts neural = RecallNeuralTts.getInstance(getContext());
        JSObject packs = new JSObject();
        for (String k : keys) {
            JSObject info = new JSObject();
            boolean ready = neural.isVoiceReady(k);
            info.put("downloaded", ready);
            info.put("sizeBytes", 0L);
            packs.put(k, info);
        }
        JSObject res = new JSObject();
        res.put("supported", true);
        res.put("packs", packs);
        call.resolve(res);
    }

    /* ---------- Brand voice wake service ---------- */
    @PluginMethod
    public void setVoiceWakeEnabled(PluginCall call) {
        boolean enabled = Boolean.TRUE.equals(call.getBoolean("enabled", false));
        Context ctx = getContext();
        Intent svc = new Intent(ctx, RecallWakeService.class);
        try {
            RecallWakeService.setEnabled(ctx, enabled);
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
        boolean enabled = RecallWakeService.isEnabled(getContext());
        if (enabled) RecallWakeService.ensureRunning(getContext());
        res.put("enabled", enabled);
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
        boolean voiceWake = RecallWakeService.isEnabled(ctx);
        if (voiceWake) RecallWakeService.ensureRunning(ctx);
        res.put("voiceWake", voiceWake);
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

    @PluginMethod
    public void openExactAlarmSettings(PluginCall call) {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                Intent intent = new Intent(
                    Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,
                    Uri.parse("package:" + getContext().getPackageName())
                );
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(intent);
            }
            call.resolve();
        } catch (Exception e) {
            call.reject("Could not open exact alarm settings");
        }
    }
}
"""

GOOGLE_AUTH_PLUGIN_JAVA = """package com.myngian.app;

import android.content.Intent;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.auth.api.signin.GoogleSignIn;
import com.google.android.gms.auth.api.signin.GoogleSignInAccount;
import com.google.android.gms.auth.api.signin.GoogleSignInClient;
import com.google.android.gms.auth.api.signin.GoogleSignInOptions;
import com.google.android.gms.common.api.ApiException;
import com.google.android.gms.tasks.Task;

@CapacitorPlugin(name = "RecallGoogleAuth")
public class RecallGoogleAuthPlugin extends Plugin {

    @PluginMethod
    public void signIn(PluginCall call) {
        String clientId = resolveWebClientId();
        if (clientId == null || clientId.trim().isEmpty()) {
            call.reject("Google sign-in is not configured. Missing Google Cloud web client ID, Android OAuth client for com.myngian.app, and google-services.json.");
            return;
        }
        GoogleSignInOptions.Builder builder = new GoogleSignInOptions.Builder(GoogleSignInOptions.DEFAULT_SIGN_IN)
            .requestEmail()
            .requestProfile()
            .requestIdToken(clientId.trim());
        GoogleSignInClient client = GoogleSignIn.getClient(getActivity(), builder.build());
        Intent intent = client.getSignInIntent();
        startActivityForResult(call, intent, "handleSignInResult");
    }

    @ActivityCallback
    private void handleSignInResult(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Intent data = result != null ? result.getData() : null;
        if (data == null) {
            call.reject("Google sign-in was canceled.");
            return;
        }
        Task<GoogleSignInAccount> task = GoogleSignIn.getSignedInAccountFromIntent(data);
        try {
            GoogleSignInAccount account = task.getResult(ApiException.class);
            if (account == null || account.getEmail() == null || account.getEmail().trim().isEmpty()) {
                call.reject("Google sign-in did not return an email.");
                return;
            }
            JSObject ret = new JSObject();
            ret.put("email", account.getEmail());
            ret.put("displayName", account.getDisplayName() != null ? account.getDisplayName() : "");
            ret.put("id", account.getId() != null ? account.getId() : "");
            call.resolve(ret);
        } catch (ApiException error) {
            if (error.getStatusCode() == 12501) {
                call.reject("Google sign-in was canceled.");
            } else {
                call.reject("Google sign-in failed (" + error.getStatusCode() + ").");
            }
        }
    }

    private String resolveWebClientId() {
        try {
            int named = getContext().getResources().getIdentifier("google_web_client_id", "string", getContext().getPackageName());
            if (named != 0) {
                String value = getContext().getString(named);
                if (value != null && !value.trim().isEmpty()) return value.trim();
            }
        } catch (Exception ignored) {}
        try {
            int generated = getContext().getResources().getIdentifier("default_web_client_id", "string", getContext().getPackageName());
            if (generated != 0) {
                String value = getContext().getString(generated);
                if (value != null && !value.trim().isEmpty()) return value.trim();
            }
        } catch (Exception ignored) {}
        return "";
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
            android:targetPackage="com.myngian.app"
            android:targetClass="com.myngian.app.MainActivity" />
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

        # Adaptive icons crop the outer edge. Keep the brand mark inside the
        # safe zone so the spiral keeps the same margin as the brand guidelines.
        fg_canvas = Image.new('RGBA', (fg_size, fg_size), (196, 98, 78, 255))
        inset = int(round(fg_size * 72 / 108))
        scaled_mark = im.resize((inset, inset), Image.Resampling.LANCZOS)
        offset = (fg_size - inset) // 2
        fg_canvas.paste(scaled_mark, (offset, offset), scaled_mark)
        fg_canvas.save(os.path.join(target_dir, 'ic_launcher_foreground.png'), 'PNG')

        print(f"Generated icons for {folder}")


def write_native_java_plugins():
    if not os.path.exists(os.path.join('android', 'app', 'src', 'main')):
        print("Android project not generated yet; skipping Java plugins.")
        return
    os.makedirs(PACKAGE_PATH, exist_ok=True)
    old_package_path = os.path.join("android", "app", "src", "main", "java", "com", "recall", "app")
    if os.path.isdir(old_package_path) and os.path.abspath(old_package_path) != os.path.abspath(PACKAGE_PATH):
        shutil.rmtree(old_package_path)
        print("Removed leftover Java sources from the previous Android package")

    files = {
        'MainActivity.java': MAIN_ACTIVITY_JAVA,
        'RecallAlarmReceiver.java': ALARM_RECEIVER_JAVA,
        'RecallAlarmService.java': ALARM_SERVICE_JAVA,
        'RecallNeuralTts.java': NEURAL_TTS_JAVA,
        'RecallWakeService.java': WAKE_SERVICE_JAVA,
        'RecallAlarmPlugin.java': ALARM_PLUGIN_JAVA,
        'RecallGoogleAuthPlugin.java': GOOGLE_AUTH_PLUGIN_JAVA,
    }
    for fname, code in files.items():
        target = os.path.join(PACKAGE_PATH, fname)
        with open(target, 'w', encoding='utf-8') as f:
            f.write(code.replace('__APP_NAME__', APP_NAME))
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
            '            android:stopWithTask="false"\n'
            '            android:foregroundServiceType="microphone" />\n    '
        )
        content = re.sub(r'(</application>)', components_block + r'\1', content, count=1)

    if 'RecallWakeService' in content and 'android:stopWithTask="false"' not in content:
        content = content.replace(
            'android:name=".RecallWakeService"\n            android:exported="false"\n            android:foregroundServiceType="microphone"',
            'android:name=".RecallWakeService"\n            android:exported="false"\n            android:stopWithTask="false"\n            android:foregroundServiceType="microphone"',
            1
        )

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
    ink = (36, 28, 25, 255)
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
    night_sizes = {
        'drawable-night': (480, 320),
        'drawable-land-night-mdpi': (480, 320),
        'drawable-land-night-hdpi': (800, 480),
        'drawable-land-night-xhdpi': (1280, 720),
        'drawable-land-night-xxhdpi': (1600, 960),
        'drawable-land-night-xxxhdpi': (1920, 1280),
        'drawable-port-night-mdpi': (320, 480),
        'drawable-port-night-hdpi': (480, 800),
        'drawable-port-night-xhdpi': (720, 1280),
        'drawable-port-night-xxhdpi': (960, 1600),
        'drawable-port-night-xxxhdpi': (1280, 1920),
    }
    def write_splash(folder, width, height, fill):
        target_dir = os.path.join(res_dir, folder)
        os.makedirs(target_dir, exist_ok=True)
        canvas = Image.new('RGBA', (width, height), fill)
        side = int(min(width, height) * 0.40)
        scaled = mark.resize((side, side), Image.Resampling.LANCZOS)
        canvas.paste(scaled, ((width - side) // 2, (height - side) // 2), scaled)
        canvas.save(os.path.join(target_dir, 'splash.png'), 'PNG')
        print(f"Generated splash for {folder}")
    for folder, (width, height) in sizes.items():
        write_splash(folder, width, height, paper)
    for folder, (width, height) in night_sizes.items():
        write_splash(folder, width, height, ink)


def patch_strings():
    strings_path = os.path.join('android', 'app', 'src', 'main', 'res', 'values', 'strings.xml')
    if not os.path.exists(strings_path):
        return
    with open(strings_path, 'r', encoding='utf-8') as f:
        content = f.read()
    content = re.sub(r'<string name="app_name">[^<]*</string>', f'<string name="app_name">{APP_NAME}</string>', content, count=1)
    content = re.sub(r'<string name="title_activity_main">[^<]*</string>', f'<string name="title_activity_main">{APP_NAME}</string>', content, count=1)
    content = re.sub(r'<string name="package_name">[^<]*</string>', f'<string name="package_name">{PACKAGE_NAME}</string>', content, count=1)
    content = re.sub(r'<string name="custom_url_scheme">[^<]*</string>', f'<string name="custom_url_scheme">{PACKAGE_NAME}</string>', content, count=1)
    client_id = GOOGLE_WEB_CLIENT_ID.strip()
    client_line = f'    <string name="google_web_client_id">{client_id}</string>'
    if 'google_web_client_id' in content:
        content = re.sub(r'\s*<string name="google_web_client_id">[^<]*</string>', '\n' + client_line, content, count=1)
    else:
        content = content.replace('</resources>', client_line + '\n</resources>', 1)
    with open(strings_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f'Patched Android strings to {APP_NAME} ({PACKAGE_NAME}).')


def patch_theme():
    styles_path = os.path.join('android', 'app', 'src', 'main', 'res', 'values', 'styles.xml')
    if not os.path.exists(styles_path):
        return
    with open(styles_path, 'r', encoding='utf-8') as f:
        content = f.read()
    if 'android:statusBarColor' not in content:
        content = content.replace(
            '<item name="android:background">@null</item>',
            '<item name="android:background">@null</item>\n'
            '        <item name="android:statusBarColor">@android:color/transparent</item>\n'
            '        <item name="android:navigationBarColor">@android:color/transparent</item>\n'
            '        <item name="android:windowLightStatusBar">true</item>\n'
            '        <item name="android:windowDrawsSystemBarBackgrounds">true</item>',
            1,
        )
        with open(styles_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print('Patched app theme so the screen fills behind the system bars.')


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
    content = re.sub(r'namespace\s+"[^"]+"', f'namespace "{PACKAGE_NAME}"', content, count=1)
    content = re.sub(r'applicationId\s+"[^"]+"', f'applicationId "{PACKAGE_NAME}"', content, count=1)

    google_services_src = os.path.join('scripts', 'google-services.json')
    google_services_dst = os.path.join('android', 'app', 'google-services.json')
    if os.path.exists(google_services_src):
        shutil.copy2(google_services_src, google_services_dst)
        print("Copied scripts/google-services.json into android/app/")

    if 'archivesBaseName' in content:
        content = re.sub(r'setProperty\("archivesBaseName",\s*"[^"]+"\)', 'setProperty("archivesBaseName", "Myngian")', content, count=1)
    else:
        content = re.sub(r'(defaultConfig\s*\{)', r'\1\n        setProperty("archivesBaseName", "Myngian")', content, count=1)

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

    if 'play-services-auth' not in content:
        content = re.sub(
            r'(dependencies\s*\{)',
            r'\1\n    implementation "com.google.android.gms:play-services-auth:21.2.0"\n',
            content,
            count=1,
        )

    if "noCompress 'onnx'" not in content:
        content = content.replace(
            "ignoreAssetsPattern '!.svn:!.git:!.ds_store:!*.scc:.*:!CVS:!thumbs.db:!picasa.ini:!*~'",
            "ignoreAssetsPattern '!.svn:!.git:!.ds_store:!*.scc:.*:!CVS:!thumbs.db:!picasa.ini:!*~'\n            noCompress 'onnx'",
            1,
        )

    with open(gradle_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Patched build.gradle (versionCode={vcode}, persistent keystore, Sherpa-ONNX neural TTS, commons-compress).")


VOICE_MODELS = {
    'warm': 'vits-piper-en_US-amy-medium-int8',
    'buttery': 'vits-piper-en_US-joe-medium-int8',
    'airy': 'vits-piper-en_GB-alba-medium-int8',
    'bold': 'vits-piper-en_GB-alan-medium-int8',
    'mellow': 'vits-piper-en_US-kristin-medium-int8',
}


def _keep_espeak_file(rel_path):
    name = os.path.basename(rel_path)
    if name.endswith('_dict') and name != 'en_dict':
        return False
    return True


def pack_bundled_voices():
    """Ship the five English voices inside the APK, without the unused language dictionaries."""
    import tarfile
    import urllib.request

    assets = os.path.join('android', 'app', 'src', 'main', 'assets', 'voices')
    cache = os.path.join('scripts', '.voice-cache')
    os.makedirs(cache, exist_ok=True)
    os.makedirs(assets, exist_ok=True)
    espeak_dest = os.path.join(assets, 'espeak-ng-data')

    for key, model in VOICE_MODELS.items():
        voice_dir = os.path.join(assets, key)
        onnx_dest = os.path.join(voice_dir, 'model.onnx')
        tokens_dest = os.path.join(voice_dir, 'tokens.txt')
        if os.path.exists(onnx_dest) and os.path.exists(tokens_dest) and os.path.isdir(espeak_dest):
            print(f"Packed voice already present: {key}")
            continue

        archive = os.path.join(cache, model + '.tar.bz2')
        if not os.path.exists(archive) or os.path.getsize(archive) < 1000000:
            url = f'https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/{model}.tar.bz2'
            print(f"Downloading {model}...")
            urllib.request.urlretrieve(url, archive)

        os.makedirs(voice_dir, exist_ok=True)
        need_espeak = not os.path.exists(os.path.join(espeak_dest, 'en_dict'))
        with tarfile.open(archive, 'r:bz2') as tar:
            for member in tar.getmembers():
                if not member.isfile():
                    continue
                name = member.name.replace('\\', '/')
                base = os.path.basename(name)
                src = tar.extractfile(member)
                if src is None:
                    continue
                data = src.read()
                if base.endswith('.onnx'):
                    with open(onnx_dest, 'wb') as out:
                        out.write(data)
                elif base == 'tokens.txt':
                    with open(tokens_dest, 'wb') as out:
                        out.write(data)
                elif '/espeak-ng-data/' in name and need_espeak:
                    rel = name.split('/espeak-ng-data/', 1)[1]
                    if not _keep_espeak_file(rel):
                        continue
                    dest = os.path.join(espeak_dest, rel.replace('/', os.sep))
                    parent = os.path.dirname(dest)
                    if parent:
                        os.makedirs(parent, exist_ok=True)
                    with open(dest, 'wb') as out:
                        out.write(data)
        if not os.path.exists(onnx_dest) or not os.path.exists(tokens_dest):
            raise RuntimeError(f'Voice files missing for {key}')
        size_mb = os.path.getsize(onnx_dest) / (1024 * 1024)
        print(f"Packed {key} voice model ({size_mb:.1f} MB)")

    if not os.path.isdir(espeak_dest):
        raise RuntimeError('English speech data was not packed')
    espeak_bytes = 0
    for root, _dirs, files in os.walk(espeak_dest):
        for fname in files:
            espeak_bytes += os.path.getsize(os.path.join(root, fname))
    print(f"Packed shared English speech data ({espeak_bytes / (1024 * 1024):.1f} MB)")


if __name__ == '__main__':
    generate_icons()
    generate_splash()
    write_native_java_plugins()
    patch_manifest()
    patch_strings()
    patch_theme()
    patch_colors()
    patch_speech_recognition_plugin()
    patch_gradle()
    pack_bundled_voices()
