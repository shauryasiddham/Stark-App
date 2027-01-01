package app.stark

import org.json.JSONObject
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.LocalTime
import java.time.temporal.ChronoUnit

/** What the web side last told us: when to remind, and about what. */
class Plan(
    val slots: List<LocalTime>, val rescue: LocalTime?, val doneOn: LocalDate?,
    private val streak: Int, private val freezes: Int, val dark: Boolean?, private val title: String, private val text: String,
) {
    data class Note(val title: String, val text: String)

    fun done(today: LocalDate) = doneOn == today

    /** The streak as it stands today, even if Stark hasn't been opened for a while. */
    fun streak(today: LocalDate): Int {
        val last = doneOn ?: return 0
        val missed = ChronoUnit.DAYS.between(last, today) - 1
        return if (missed <= freezes) streak else 0
    }

    /** What to say now, or nothing if today is already done. */
    fun note(today: LocalDate, rescue: Boolean): Note? {
        if (done(today)) return null
        val n = streak(today)
        if (!rescue) return Note(title, text)
        return if (n > 0) Note("Your $n-day streak is waiting", "$title It takes about five minutes.") else null
    }

    /** The next time each reminder should go off. True marks the last-chance one. */
    fun next(now: LocalDateTime): List<Pair<LocalDateTime, Boolean>> =
        (slots.distinct().map { it to false } + listOfNotNull(rescue?.let { it to true })).map { (t, last) ->
            val at = now.toLocalDate().atTime(t)
            (if (at.isAfter(now)) at else at.plusDays(1)) to last
        }

    companion object {
        fun parse(json: String): Plan? = runCatching {
            val o = JSONObject(json)
            val slots = o.getJSONArray("slots")
            val first = o.getJSONArray("teasers").getJSONObject(0)
            fun text(k: String) = if (o.isNull(k)) null else o.optString(k).ifEmpty { null }
            Plan(
                (0 until slots.length()).map { LocalTime.parse(slots.getString(it)) }, text("rescue")?.let(LocalTime::parse), text("doneOn")?.let(LocalDate::parse),
                o.optInt("streak"), o.optInt("freezes"), if (o.isNull("dark")) null else o.optBoolean("dark"), first.getString("title"), first.getString("text"),
            )
        }.getOrNull()
    }
}
