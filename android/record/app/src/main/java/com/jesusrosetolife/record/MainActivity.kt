package com.jesusrosetolife.record

import android.Manifest
import android.content.pm.PackageManager
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Typeface
import android.os.Bundle
import android.util.Rational
import android.view.Gravity
import android.view.View
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.view.ViewGroup.LayoutParams.WRAP_CONTENT
import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import androidx.camera.view.PreviewView
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import com.jesusrosetolife.shared.WebShell
import com.jesusrosetolife.shared.app_update_bridge_add
import com.jesusrosetolife.shared.web_url_remember
import com.jesusrosetolife.shared.web_url_remembered_or_start
import com.jesusrosetolife.shared_camera.CameraRecorder
import com.jesusrosetolife.shared_camera.video_speech_trim_join_save
import android.util.Base64
import android.widget.Toast
import org.json.JSONObject
import java.io.File

// The recorder is the love bible_record page; this app adds only the camera a browser
// could not give upright. The page chooses the passage, lays out its words, plays the take
// back and sends it - the same code the website runs. When it asks to record, this opens
// the camera full screen with those words painted over it, and when the take is done it
// hands the file back to the page at WebShell.NATIVE_PREFIX + TAKE.
class MainActivity : AppCompatActivity() {
    companion object {
        const val DEV_HOST = "omnibook5ml.local"
        // The owner's build (debug) opens the development page; the store build (release)
        // opens the public site (app/build.gradle.kts).
        val START_URL: String = BuildConfig.START_URL
        const val TAKE = "take.mp4"
        const val PERMISSIONS_ASKED = 1
    }

    private lateinit var web: WebView
    private lateinit var camera_layer: FrameLayout
    private lateinit var record_button: Button
    private lateinit var save_button: Button
    private lateinit var restart_button: Button
    private lateinit var close_button: Button
    private lateinit var recorder: CameraRecorder

    // What to do with a take once the camera has finished writing it: "save" hands it to the
    // page, "restart" records again, "cancel" closes the camera. Stopping always finishes the
    // file, so this is the only thing that tells a kept take from a thrown-away one.
    private var after = "save"

    // What the page asked to be painted: the passage's reference and the lines and sizes
    // it laid out, for a frame `width` wide. Read on the camera's thread, set on the main one.
    @Volatile private var words: JSONObject? = null

    private val take: File get() = File(cacheDir, TAKE)

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val root = FrameLayout(this)
        web = WebShell.create(this, DEV_HOST, START_URL) { name -> if (name == TAKE && take.exists()) take else null }
        web.addJavascriptInterface(Bridge(), "love_record_native")
        if (BuildConfig.LOCAL) {
            // The public builds keep every take on the phone (human 2026-11-25: no send or
            // sync); the page sees love_record_local and hides Send and Back up.
            web.addJavascriptInterface(Any(), "love_record_local")
        }
        if (BuildConfig.UPDATE_FOLDER != "") {
            // Update app is offered by the page, in its Settings (human 2026-11-23). The store
            // build has none - the store updates it.
            app_update_bridge_add(this, web, BuildConfig.UPDATE_FOLDER, "Record Bible by ChristArose")
        }
        root.addView(web, FrameLayout.LayoutParams(MATCH_PARENT, MATCH_PARENT))

        camera_layer = FrameLayout(this)
        camera_layer.setBackgroundColor(Color.BLACK)
        camera_layer.visibility = View.GONE
        val preview_view = PreviewView(this)
        // Fit, not fill: the screen shows the whole of what is recorded, so no word painted
        // near an edge is on the video but off the screen.
        preview_view.scaleType = PreviewView.ScaleType.FIT_CENTER
        preview_view.implementationMode = PreviewView.ImplementationMode.COMPATIBLE
        // The picture above, the buttons below it rather than over it: at the bottom so your
        // thumb on Record is not in front of the camera at the top (human 2026-11-23), and
        // below the picture so they never cover the words painted along its bottom.
        val picture_and_buttons = LinearLayout(this)
        picture_and_buttons.orientation = LinearLayout.VERTICAL
        picture_and_buttons.addView(preview_view, LinearLayout.LayoutParams(MATCH_PARENT, 0, 1f))
        camera_layer.addView(picture_and_buttons, FrameLayout.LayoutParams(MATCH_PARENT, MATCH_PARENT))
        val buttons = LinearLayout(this)
        buttons.orientation = LinearLayout.HORIZONTAL
        buttons.gravity = Gravity.CENTER
        record_button = Button(this)
        record_button.text = "Record"
        record_button.setOnClickListener { record_toggle() }
        // While recording: Stop and save, Restart, Cancel (human 2026-12-01). Restart and
        // Cancel throw the new take away and never reach the page, so the take already saved
        // for the passage stays as it was.
        restart_button = Button(this)
        restart_button.text = "Restart"
        restart_button.setOnClickListener { take_end("restart") }
        close_button = Button(this)
        close_button.setOnClickListener { if (recorder.recording_is) take_end("cancel") else camera_close() }
        buttons.addView(record_button)
        buttons.addView(restart_button)
        buttons.addView(close_button)
        buttons_idle()
        picture_and_buttons.addView(buttons, LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT))
        root.addView(camera_layer, FrameLayout.LayoutParams(MATCH_PARENT, MATCH_PARENT))
        setContentView(root)
        // Android 15 draws every app under the status bar, the camera cutout and the system
        // buttons; the app is kept inside them, so nothing is hidden or untappable (human
        // 2026-11-23: the top bar was behind the camera, so no project could be chosen).
        ViewCompat.setOnApplyWindowInsetsListener(root) { view, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            WindowInsetsCompat.CONSUMED
        }

        // 9:16 upright: the shape of a YouTube Short.
        recorder = CameraRecorder(this, preview_view, Rational(9, 16)) { canvas, w, h -> words_draw(canvas, w, h) }
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (camera_layer.visibility == View.VISIBLE) {
                    if (recorder.recording_is) take_end("cancel") else camera_close()
                }
                else if (web.canGoBack()) web.goBack()
                else finish()
            }
        })
        web.loadUrl(web_url_remembered_or_start(this, START_URL))
    }

    // Kept whenever the app leaves the screen, so reopening it opens the same passage.
    override fun onPause() {
        super.onPause()
        web_url_remember(this, web)
    }

    inner class Bridge {
        @JavascriptInterface
        fun record_open(message: String) {
            runOnUiThread {
                words = JSONObject(message)
                camera_open()
            }
        }

        // Download: the page hands over one or more takes in base64 pieces (a page cannot hand
        // the app a file any other way), then the app saves one video to Downloads - the takes
        // in order, each cut down to its speaking (human 2026-11-24). Each piece decodes on its
        // own, so pieces never split a letter group.
        @JavascriptInterface
        fun download_begin(name: String) {
            download_name = name
            download_files.forEach { it.delete() }
            download_files.clear()
        }

        @JavascriptInterface
        fun download_part() {
            val file = File(cacheDir, "download_input_${download_files.size}")
            file.delete()
            download_files.add(file)
        }

        @JavascriptInterface
        fun download_piece(base64: String) {
            download_files.last().appendBytes(Base64.decode(base64, Base64.DEFAULT))
        }

        @JavascriptInterface
        fun download_end() {
            runOnUiThread {
                Toast.makeText(this@MainActivity, "Trimming to the reading...", Toast.LENGTH_SHORT).show()
                video_speech_trim_join_save(this@MainActivity, download_files.toList(), download_name) { said ->
                    Toast.makeText(this@MainActivity, said, Toast.LENGTH_LONG).show()
                }
            }
        }
    }

    private var download_name = "reading.mp4"
    private val download_files = ArrayList<File>()

    private fun permissions_missing(): List<String> =
        listOf(Manifest.permission.CAMERA, Manifest.permission.RECORD_AUDIO)
            .filter { ContextCompat.checkSelfPermission(this, it) != PackageManager.PERMISSION_GRANTED }

    private fun camera_open() {
        val missing = permissions_missing()
        if (missing.isNotEmpty()) {
            requestPermissions(missing.toTypedArray(), PERMISSIONS_ASKED)
            return
        }
        camera_layer.visibility = View.VISIBLE
        buttons_idle()
        recorder.open { error -> runOnUiThread { page_tell("The camera did not open: $error") } }
    }

    override fun onRequestPermissionsResult(code: Int, permissions: Array<out String>, results: IntArray) {
        super.onRequestPermissionsResult(code, permissions, results)
        if (code != PERMISSIONS_ASKED) return
        if (permissions_missing().isEmpty()) camera_open()
        else page_tell("The camera and microphone were not allowed.")
    }

    private fun record_toggle() {
        if (recorder.recording_is) take_end("save") else record_start()
    }

    // Before a take: Record and Close.
    private fun buttons_idle() {
        record_button.text = "Record"
        record_button.isEnabled = true
        restart_button.visibility = View.GONE
        close_button.text = "Close"
        close_button.isEnabled = true
    }

    private fun buttons_enabled(on: Boolean) {
        record_button.isEnabled = on
        restart_button.isEnabled = on
        close_button.isEnabled = on
    }

    private fun take_end(what: String) {
        after = what
        // Off until the camera has finished the file, so a second tap cannot change its fate.
        buttons_enabled(false)
        recorder.stop()
    }

    private fun record_start() {
        take.delete()
        after = "save"
        // "Recording" only once the camera says it is (human 2026-11-30: the first word was
        // lost to the moment a phone takes to start). REJECTED: a 3-2-1 count - every take
        // would wait for it; this way the wait is only as long as the phone really needs.
        // Until then the buttons are off, so a second tap cannot stop what has not begun.
        record_button.text = "Starting…"
        buttons_enabled(false)
        val started = {
            record_button.text = "🔴 Stop and save"
            restart_button.visibility = View.VISIBLE
            close_button.text = "Cancel"
            buttons_enabled(true)
        }
        recorder.start(take, started) { file, error ->
            buttons_idle()
            when (after) {
                "restart" -> {
                    take.delete()
                    record_start()
                }
                "cancel" -> {
                    take.delete()
                    camera_close()
                }
                else -> {
                    camera_layer.visibility = View.GONE
                    recorder.close()
                    page_tell(if (file == null) error ?: "no recording" else "")
                }
            }
        }
    }

    private fun camera_close() {
        recorder.close()
        camera_layer.visibility = View.GONE
    }

    // Tells the page the take is ready (an empty message) or why there is none.
    private fun page_tell(error: String) {
        web.evaluateJavascript("window.love_record_native_done(${JSONObject.quote(error)})", null)
    }

    // Paints the words the page laid out, the same band the website's canvas paints: the page's
    // sizes are for a frame `width` wide, so all of them are scaled to this one.
    private fun words_draw(canvas: Canvas, w: Float, h: Float) {
        val o = words ?: return
        val k = w / o.getDouble("width").toFloat()
        val margin = o.getDouble("margin").toFloat() * k
        val size = o.getDouble("size").toFloat() * k
        val reference_size = o.getDouble("reference_size").toFloat() * k
        val line_height = o.getDouble("line_height").toFloat() * k
        val band = o.getDouble("band").toFloat() * k
        val lines = o.getJSONArray("lines")
        // The words sit along the top (human 2026-11-24: can the words be above, not below?):
        // that is where the camera is, so a reader's eyes stay near the lens while reading.
        val top = 0f
        val shade = Paint()
        shade.color = Color.argb(140, 0, 0, 0)
        canvas.drawRect(0f, top, w, top + band, shade)
        val paint = Paint(Paint.ANTI_ALIAS_FLAG)
        paint.color = Color.WHITE
        paint.textSize = reference_size
        paint.typeface = Typeface.DEFAULT_BOLD
        // The page draws from the top of each line; Android draws from its baseline.
        var y = top + margin * 0.6f
        canvas.drawText(o.getString("reference"), margin, y - paint.ascent(), paint)
        paint.textSize = size
        paint.typeface = Typeface.DEFAULT
        y += reference_size * 1.4f
        for (i in 0 until lines.length()) {
            canvas.drawText(lines.getString(i), margin, y - paint.ascent(), paint)
            y += line_height
        }
    }
}
