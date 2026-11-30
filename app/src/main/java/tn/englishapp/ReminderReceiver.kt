package tn.englishapp

import android.Manifest
import android.app.AlarmManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

/**
 * Daily study reminder (habit building): fires at the time chosen in the app and shows a
 * notification only if the learner has not studied yet today. Rescheduled after a reboot.
 */
class ReminderReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_BOOT_COMPLETED || intent.action == Intent.ACTION_MY_PACKAGE_REPLACED) {
            schedule(context)
            return
        }
        if (intent.action != ACTION_REMIND) return
        val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
        if (prefs.getString(KEY_LAST_DAY, "") == today()) return // already studied today
        val streak = prefs.getInt(KEY_STREAK, 0)
        val text = if (streak > 0) "🔥 سلسلتك $streak أيام: 10 دقائق من الإنجليزية الآن تحافظ عليها!"
        else "حان وقت الإنجليزية! جلسة ذكية من 10 دقائق في انتظارك 🧠"
        notify(context, "إنجليزي بالعربي", text)
    }

    companion object {
        const val ACTION_REMIND = "tn.englishapp.REMIND"
        const val PREFS = "ui"
        const val KEY_HOUR = "remind_hour"
        const val KEY_MIN = "remind_min"
        const val KEY_LAST_DAY = "last_study_day"
        const val KEY_STREAK = "streak"
        private const val CHANNEL = "daily"

        fun today(): String = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())

        private fun pending(context: Context): PendingIntent =
            PendingIntent.getBroadcast(
                context, 1,
                Intent(context, ReminderReceiver::class.java).setAction(ACTION_REMIND),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )

        /** Schedule (or cancel when hour < 0) the daily alarm from the saved settings. */
        fun schedule(context: Context) {
            val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            val hour = prefs.getInt(KEY_HOUR, -1)
            val min = prefs.getInt(KEY_MIN, 0)
            val am = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager
            am.cancel(pending(context))
            if (hour < 0) return
            val cal = Calendar.getInstance().apply {
                set(Calendar.HOUR_OF_DAY, hour); set(Calendar.MINUTE, min); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
                if (timeInMillis <= System.currentTimeMillis()) add(Calendar.DAY_OF_YEAR, 1)
            }
            // Inexact repeating alarm: battery friendly and needs no special permission.
            am.setInexactRepeating(AlarmManager.RTC_WAKEUP, cal.timeInMillis, AlarmManager.INTERVAL_DAY, pending(context))
        }

        private fun notify(context: Context, title: String, text: String) {
            val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            if (Build.VERSION.SDK_INT >= 26 && nm.getNotificationChannel(CHANNEL) == null) {
                nm.createNotificationChannel(NotificationChannel(CHANNEL, "تذكير يومي", NotificationManager.IMPORTANCE_DEFAULT))
            }
            if (Build.VERSION.SDK_INT >= 33 &&
                ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
            ) return
            val open = PendingIntent.getActivity(
                context, 0,
                Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            val n = NotificationCompat.Builder(context, CHANNEL)
                .setSmallIcon(R.drawable.ic_notif)
                .setContentTitle(title)
                .setContentText(text)
                .setStyle(NotificationCompat.BigTextStyle().bigText(text))
                .setContentIntent(open)
                .setAutoCancel(true)
                .build()
            NotificationManagerCompat.from(context).notify(1, n)
        }
    }
}
