import os
import re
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
        handleAlarmIntent(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleAlarmIntent(intent);
    }

    private void handleAlarmIntent(Intent intent) {
        if (intent == null) return;
        String reminderId = intent.getStringExtra(RecallAlarmReceiver.EXTRA_REMINDER_ID);
        boolean fromAlarm = intent.getBooleanExtra(RecallAlarmReceiver.EXTRA_FROM_ALARM, false);
        if (fromAlarm || (reminderId != null && !reminderId.isEmpty())) {
            applyLockScreenWakeFlags();
            if (reminderId != null && !reminderId.isEmpty()) {
                RecallAlarmPlugin.dispatchAlarmFired(reminderId);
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

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;
import androidx.core.app.NotificationCompat;

public class RecallAlarmReceiver extends BroadcastReceiver {

    public static final String CHANNEL_ID = "recall_alarm_channel_v2";
    public static final String EXTRA_REMINDER_ID = "recall_reminder_id";
    public static final String EXTRA_REMINDER_TASK = "recall_reminder_task";
    public static final String EXTRA_REMINDER_BODY = "recall_reminder_body";
    public static final String EXTRA_FROM_ALARM = "recall_from_alarm";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null) return;

        String reminderId = intent.getStringExtra(EXTRA_REMINDER_ID);
        String task = intent.getStringExtra(EXTRA_REMINDER_TASK);
        String body = intent.getStringExtra(EXTRA_REMINDER_BODY);
        if (task == null || task.isEmpty()) task = "Recall Reminder";
        if (body == null || body.isEmpty()) body = task;

        PowerManager pm = (PowerManager) context.getSystemService(Context.POWER_SERVICE);
        PowerManager.WakeLock wakeLock = null;
        if (pm != null) {
            try {
                wakeLock = pm.newWakeLock(
                    PowerManager.PARTIAL_WAKE_LOCK | PowerManager.ACQUIRE_CAUSES_WAKEUP,
                    "Recall:AlarmWakeLock"
                );
                wakeLock.acquire(15000L);
            } catch (Exception ignored) {
                try {
                    wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "Recall:AlarmWakeLock");
                    wakeLock.acquire(15000L);
                } catch (Exception ignored2) {}
            }
        }

        int notifId = (reminderId != null ? reminderId.hashCode() : (int) System.currentTimeMillis()) & 0x7fffffff;

        Intent launchIntent = new Intent(context, MainActivity.class);
        launchIntent.setAction("com.recall.app.ACTION_ALARM_" + notifId);
        launchIntent.putExtra(EXTRA_REMINDER_ID, reminderId);
        launchIntent.putExtra(EXTRA_REMINDER_TASK, task);
        launchIntent.putExtra(EXTRA_REMINDER_BODY, body);
        launchIntent.putExtra(EXTRA_FROM_ALARM, true);
        launchIntent.addFlags(
            Intent.FLAG_ACTIVITY_NEW_TASK |
            Intent.FLAG_ACTIVITY_SINGLE_TOP |
            Intent.FLAG_ACTIVITY_CLEAR_TOP |
            Intent.FLAG_ACTIVITY_REORDER_TO_FRONT
        );

        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent fullScreenPendingIntent = PendingIntent.getActivity(context, notifId, launchIntent, piFlags);

        ensureAlarmChannel(context);

        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, CHANNEL_ID)
            .setSmallIcon(context.getApplicationInfo().icon)
            .setContentTitle("Recall")
            .setContentText(body)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setAutoCancel(true)
            .setOngoing(false)
            .setVibrate(new long[]{0, 250, 150, 250})
            .setContentIntent(fullScreenPendingIntent)
            .setFullScreenIntent(fullScreenPendingIntent, true);

        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            try {
                nm.notify(notifId, builder.build());
            } catch (Exception ignored) {}
        }

        // Bring alarm takeover screen to foreground immediately when overlay or foreground launch is permitted
        try {
            boolean canOverlay = Build.VERSION.SDK_INT < Build.VERSION_CODES.M || Settings.canDrawOverlays(context);
            if (canOverlay || RecallAlarmPlugin.isAppForeground()) {
                context.startActivity(launchIntent);
            } else {
                // Also attempt direct launch as fallback for OEMs allowing alarm receiver starts
                context.startActivity(launchIntent);
            }
        } catch (Exception ignored) {}

        // If the app is already alive in memory, notify JS immediately
        if (reminderId != null && !reminderId.isEmpty()) {
            RecallAlarmPlugin.dispatchAlarmFired(reminderId);
        }

        if (wakeLock != null && wakeLock.isHeld()) {
            try {
                wakeLock.release();
            } catch (Exception ignored) {}
        }
    }

    public static void ensureAlarmChannel(Context context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;
            NotificationChannel existing = nm.getNotificationChannel(CHANNEL_ID);
            if (existing != null) return;

            NotificationChannel channel = new NotificationChannel(
                CHANNEL_ID,
                "Recall Voice Alarms",
                NotificationManager.IMPORTANCE_HIGH
            );
            channel.setDescription("Urgent full-screen spoken reminders");
            channel.enableVibration(true);
            channel.setVibrationPattern(new long[]{0, 250, 150, 250});
            channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            channel.setBypassDnd(true);
            Uri alarmSound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            AudioAttributes attrs = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_ALARM)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();
            channel.setSound(alarmSound, attrs);
            nm.createNotificationChannel(channel);
        }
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

    public static void dispatchAlarmFired(String reminderId) {
        pendingReminderId = reminderId;
        RecallAlarmPlugin inst = activeInstance;
        if (inst != null) {
            JSObject data = new JSObject();
            data.put("reminderId", reminderId);
            inst.notifyListeners("alarmFired", data, true);
        }
    }

    @Override
    public void load() {
        activeInstance = this;
        audioManager = (AudioManager) getContext().getSystemService(Context.AUDIO_SERVICE);
        RecallAlarmReceiver.ensureAlarmChannel(getContext());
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
                @Override
                public void onStart(String utteranceId) {}

                @Override
                public void onDone(String utteranceId) {
                    abandonAudioFocus();
                    resolveSpeakCall(utteranceId, true);
                }

                @Override
                public void onError(String utteranceId) {
                    abandonAudioFocus();
                    resolveSpeakCall(utteranceId, false);
                }

                @Override
                public void onError(String utteranceId, int errorCode) {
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
            try {
                tts.stop();
                tts.shutdown();
            } catch (Exception ignored) {}
            tts = null;
        }
        if (activeInstance == this) {
            activeInstance = null;
        }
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
        String task = call.getString("task", "Recall Reminder");
        String body = call.getString("body", task);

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
        Intent intent = new Intent(ctx, RecallAlarmReceiver.class);
        intent.setAction("com.recall.app.ALARM_" + reqCode);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_ID, id);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_TASK, task);
        intent.putExtra(RecallAlarmReceiver.EXTRA_REMINDER_BODY, body);

        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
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

        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am != null) {
            Intent intent = new Intent(ctx, RecallAlarmReceiver.class);
            intent.setAction("com.recall.app.ALARM_" + reqCode);
            int piFlags = PendingIntent.FLAG_NO_CREATE;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                piFlags |= PendingIntent.FLAG_IMMUTABLE;
            }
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
        pendingReminderId = null;
        call.resolve(res);
    }

    @PluginMethod
    public void clearAlarmFlags(PluginCall call) {
        Activity act = getActivity();
        if (act instanceof MainActivity) {
            ((MainActivity) act).clearLockScreenWakeFlags();
        }
        String id = call.getString("id", "");
        if (id != null && !id.isEmpty()) {
            NotificationManager nm = (NotificationManager) getContext().getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) {
                try { nm.cancel(id.hashCode() & 0x7fffffff); } catch (Exception ignored) {}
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
        Boolean overrideAudio = call.getBoolean("overrideAudio", false);

        if (text == null || text.trim().isEmpty()) {
            JSObject res = new JSObject();
            res.put("completed", true);
            call.resolve(res);
            return;
        }

        if (tts == null) {
            initTtsEngine();
        }

        float safeRate = rate != null ? rate : 1.0f;
        float safePitch = pitch != null ? pitch : 1.0f;
        boolean safeOverride = Boolean.TRUE.equals(overrideAudio);

        if (!ttsReady) {
            // Brief retry once after 250ms if engine is still initializing on cold boot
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
            // Flush any previous calls cleanly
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
        try {
            if (tts != null) {
                tts.stop();
            }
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
    public void checkSpecialPermissions(PluginCall call) {
        Context ctx = getContext();
        boolean overlay = true;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            overlay = Settings.canDrawOverlays(ctx);
        }

        boolean battery = true;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            PowerManager pm = (PowerManager) ctx.getSystemService(Context.POWER_SERVICE);
            if (pm != null) {
                battery = pm.isIgnoringBatteryOptimizations(ctx.getPackageName());
            }
        }

        boolean exactAlarm = true;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
            if (am != null) {
                exactAlarm = am.canScheduleExactAlarms();
            }
        }

        boolean fullScreenIntent = true;
        if (Build.VERSION.SDK_INT >= 34) {
            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) {
                fullScreenIntent = nm.canUseFullScreenIntent();
            }
        }

        JSObject res = new JSObject();
        res.put("overlay", overlay);
        res.put("battery", battery);
        res.put("exactAlarm", exactAlarm);
        res.put("fullScreenIntent", fullScreenIntent);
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

        # 1. Standard icon
        std_icon = im.resize((std_size, std_size), Image.Resampling.LANCZOS)
        std_icon.save(os.path.join(target_dir, 'ic_launcher.png'), 'PNG')

        # 2. Round icon (masked to circle)
        mask = Image.new('L', (std_size, std_size), 0)
        draw = ImageDraw.Draw(mask)
        draw.ellipse((0, 0, std_size, std_size), fill=255)
        round_icon = Image.new('RGBA', (std_size, std_size), (0, 0, 0, 0))
        round_icon.paste(std_icon, (0, 0), mask=mask)
        round_icon.save(os.path.join(target_dir, 'ic_launcher_round.png'), 'PNG')

        # 3. Adaptive foreground (108dp canvas, ~70% scaled center)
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
        'RecallAlarmPlugin.java': ALARM_PLUGIN_JAVA,
    }
    for fname, code in files.items():
        target = os.path.join(PACKAGE_PATH, fname)
        with open(target, 'w', encoding='utf-8') as f:
            f.write(code)
        print(f"Wrote native Android class: {target}")

    # Write shortcuts.xml for Assistant voice opening ("Hey Google, open Recall")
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
    ]

    perms_to_add = []
    for p in permissions:
        if p not in content:
            perms_to_add.append(f'    <uses-permission android:name="{p}" />')

    if perms_to_add:
        insert_text = "\n".join(perms_to_add) + "\n"
        content = re.sub(r'(<application\b)', insert_text + r'\1', content, count=1)

    # Enable showWhenLocked and turnScreenOn on MainActivity so alarms wake the screen over lock screen
    if 'android:showWhenLocked' not in content:
        content = re.sub(
            r'(<activity[^>]*android:name="\.MainActivity")',
            r'\1\n            android:showWhenLocked="true"\n            android:turnScreenOn="true"',
            content,
            count=1
        )

    # Attach shortcuts metadata to MainActivity
    if 'android.app.shortcuts' not in content:
        shortcut_meta = (
            '\n            <meta-data\n'
            '                android:name="android.app.shortcuts"\n'
            '                android:resource="@xml/shortcuts" />\n        '
        )
        content = re.sub(r'(</activity>)', shortcut_meta + r'\1', content, count=1)

    # Register RecallAlarmReceiver inside <application>
    if 'RecallAlarmReceiver' not in content:
        receiver_block = (
            '\n        <receiver\n'
            '            android:name=".RecallAlarmReceiver"\n'
            '            android:exported="false" />\n    '
        )
        content = re.sub(r'(</application>)', receiver_block + r'\1', content, count=1)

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
    print("Patched AndroidManifest.xml with full-screen alarm, exact alarm, audio override, shortcuts, and receiver.")


def patch_colors():
    colors_path = os.path.join('android', 'app', 'src', 'main', 'res', 'values', 'colors.xml')
    if not os.path.exists(colors_path):
        return
    with open(colors_path, 'r', encoding='utf-8') as f:
        content = f.read()
    content = re.sub(r'<color name="ic_launcher_background">#[0-9a-fA-F]+</color>',
                     '<color name="ic_launcher_background">#FAFAF7</color>', content)
    with open(colors_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Patched colors.xml ic_launcher_background.")


def patch_gradle():
    gradle_path = os.path.join('android', 'app', 'build.gradle')
    if not os.path.exists(gradle_path):
        return
    with open(gradle_path, 'r', encoding='utf-8') as f:
        content = f.read()
    if 'archivesBaseName' not in content:
        content = re.sub(r'(defaultConfig\s*\{)', r'\1\n        setProperty("archivesBaseName", "Recall")', content, count=1)
        with open(gradle_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print("Patched build.gradle archivesBaseName to Recall.")


if __name__ == '__main__':
    generate_icons()
    write_native_java_plugins()
    patch_manifest()
    patch_colors()
    patch_gradle()
