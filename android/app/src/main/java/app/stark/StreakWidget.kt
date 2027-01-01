package app.stark

import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.widget.RemoteViews
import java.time.LocalDate

class StreakWidget : AppWidgetProvider() {
    override fun onUpdate(c: Context, m: AppWidgetManager, ids: IntArray) = m.updateAppWidget(ids, view(c))

    companion object {
        fun refresh(c: Context) {
            val m = AppWidgetManager.getInstance(c) ?: return
            val me = ComponentName(c, StreakWidget::class.java)
            if (m.getAppWidgetIds(me).isNotEmpty()) m.updateAppWidget(me, view(c))
        }

        private fun view(c: Context): RemoteViews {
            val p = Store.plan(c)
            val today = LocalDate.now()
            val n = p?.streak(today) ?: 0
            val done = p?.done(today) == true
            return RemoteViews(c.packageName, R.layout.widget).apply {
                setTextViewText(R.id.streak, if (n > 0) "$n-day streak" + (if (done) " · done today" else "") else "Stark")
                setTextViewText(R.id.question, if (done) "Done. Spot something you can’t explain before tomorrow." else p?.note(today, false)?.title ?: c.getString(R.string.widget_sample))
                setOnClickPendingIntent(android.R.id.background, Reminders.open(c))
            }
        }
    }
}
