package app.stark

import android.content.Context
import android.util.AtomicFile
import java.io.File

/** Two small files. AtomicFile keeps the old copy if the phone dies halfway through a save. */
object Store {
    private fun file(c: Context, name: String) = AtomicFile(File(c.filesDir, name))

    @Synchronized fun read(c: Context, name: String): String = runCatching { file(c, name).readFully().decodeToString() }.getOrDefault("")

    @Synchronized fun write(c: Context, name: String, text: String) {
        val f = file(c, name)
        val out = f.startWrite()
        try { out.write(text.toByteArray()); f.finishWrite(out) } catch (e: Exception) { f.failWrite(out) }
    }

    fun plan(c: Context) = Plan.parse(read(c, PLAN))

    const val STATE = "stark.json"
    const val PLAN = "plan.json"
}
