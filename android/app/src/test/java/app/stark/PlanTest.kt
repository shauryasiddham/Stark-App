package app.stark

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Test
import java.time.LocalDate
import java.time.LocalDateTime

class PlanTest {
    private val day = LocalDate.of(2026, 3, 10)
    private fun plan(done: String = "2026-03-09", streak: Int = 4, freezes: Int = 0, rescue: String = "\"21:00\"") =
        Plan.parse("""{"slots":["14:15","06:15"],"rescue":$rescue,"doneOn":"$done","streak":$streak,"freezes":$freezes,"dark":null,"teasers":[{"title":"Do you know how a zip works?","text":"Hook."}]}""")!!

    @Test fun `each reminder goes off at its next time`() {
        val n = plan().next(LocalDateTime.of(2026, 3, 10, 14, 15))
        assertEquals(listOf("2026-03-11T14:15", "2026-03-11T06:15", "2026-03-10T21:00"), n.map { it.first.toString() })
        assertEquals(listOf(false, false, true), n.map { it.second })
    }

    @Test fun `no reminder once today is done`() {
        assertNotNull(plan().note(day, false))
        assertNull(plan(done = "2026-03-10").note(day, false))
        assertNull(plan(done = "2026-03-10").note(day, true))
    }

    @Test fun `the last chance only comes when there's a streak to lose`() {
        assertEquals("Your 4-day streak is waiting", plan().note(day, true)?.title)
        assertNull(plan(done = "2026-03-07").note(day, true))
        assertNull(plan(done = "", streak = 0).note(day, true))
    }

    @Test fun `a freeze keeps the streak alive`() {
        assertEquals(0, plan(done = "2026-03-08").streak(day))
        assertEquals(4, plan(done = "2026-03-08", freezes = 1).streak(day))
        assertEquals(0, plan(done = "2026-03-06", freezes = 1).streak(day))
    }

    @Test fun `turned off or broken plans are safe`() {
        assertEquals(2, plan(rescue = "null").next(day.atTime(1, 0)).size)
        assertNull(Plan.parse(""))
        assertNull(Plan.parse("{\"slots\":[\"99:99\"]}"))
    }
}
