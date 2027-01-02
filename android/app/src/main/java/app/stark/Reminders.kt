package app.stark

import android.app.AlarmManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.net.Uri
import androidx.core.app.NotificationCompat
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.ZoneId

object Reminders {
    private const val CHANNEL = "daily"
    private const val NOTE = 1
    private const val MOST = 25 // every hour of the day and the last chance
    private const val MIDNIGHT = 99

    fun open(c: Context): PendingIntent = PendingIntent.getActivity(c, 0, Intent(c, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_IMMUTABLE)

    private fun alarm(c: Context, i: Int, kind: String) = PendingIntent.getBroadcast(
        c, i, Intent(c, ReminderReceiver::class.java).putExtra("kind", kind).setData(Uri.parse("stark:$i")), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT,
    )

    /** Android forgets alarms after a restart or an update, so this runs then too. */
    fun schedule(c: Context) {
        val am = c.getSystemService(AlarmManager::class.java)
        val next = Store.plan(c)?.next(LocalDateTime.now()).orEmpty()
        fun ms(t: LocalDateTime) = t.atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()
        for (i in 0 until MOST) {
            val n = next.getOrNull(i)
            if (n == null) am.cancel(alarm(c, i, "")) else am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, ms(n.first), alarm(c, i, if (n.second) "rescue" else "slot"))
        }
        // the widget turns over just after midnight
        am.set(AlarmManager.RTC, ms(LocalDate.now().plusDays(1).atTime(0, 1)), alarm(c, MIDNIGHT, "midnight"))
    }

    fun channel(c: Context) = c.getSystemService(NotificationManager::class.java).createNotificationChannel(
        NotificationChannel(CHANNEL, "Daily reminders", NotificationManager.IMPORTANCE_HIGH).apply { description = "Today’s question, again every few hours until it’s done" },
    )

    fun show(c: Context, n: Plan.Note) {
        channel(c)
        val b = NotificationCompat.Builder(c, CHANNEL).setSmallIcon(R.drawable.ic_mark).setColor(c.getColor(R.color.accent))
            .setContentTitle(n.title).setContentText(n.text).setStyle(NotificationCompat.BigTextStyle().bigText(n.text))
            .setContentIntent(open(c)).setAutoCancel(true).setCategory(NotificationCompat.CATEGORY_REMINDER)
        c.getSystemService(NotificationManager::class.java).notify(NOTE, b.build())
    }

    fun clear(c: Context) = c.getSystemService(NotificationManager::class.java).cancel(NOTE)
}

class ReminderReceiver : BroadcastReceiver() {
    override fun onReceive(c: Context, i: Intent) {
        val kind = i.getStringExtra("kind")
        if (kind == "slot" || kind == "rescue") Store.plan(c)?.note(LocalDate.now(), kind == "rescue")?.let { Reminders.show(c, it) }
        Reminders.schedule(c)
        StreakWidget.refresh(c)
    }
}

class WakeReceiver : BroadcastReceiver() {
    override fun onReceive(c: Context, i: Intent) {
        if (i.action !in setOf(Intent.ACTION_BOOT_COMPLETED, Intent.ACTION_MY_PACKAGE_REPLACED, Intent.ACTION_TIME_CHANGED, Intent.ACTION_TIMEZONE_CHANGED)) return
        Reminders.schedule(c)
        StreakWidget.refresh(c)
    }
}
