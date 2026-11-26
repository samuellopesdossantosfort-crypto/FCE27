package br.com.fce27

import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper
import android.webkit.JavascriptInterface
import org.json.JSONArray
import org.json.JSONObject

/** Ponte estreita: recebe apenas saves JSON versionados e operações sobre slots. */
class GameBridge(context: Context) {
    private val db = CareerDatabase(context.applicationContext)

    @JavascriptInterface fun listSlots(): String = db.listSlots().toString()
    @JavascriptInterface fun loadCareer(id: String): String = if (id.matches(Regex("[A-Za-z0-9_-]{1,64}"))) db.load(id) ?: "" else ""
    @JavascriptInterface fun saveCareer(id: String, label: String, payload: String): Boolean {
        if (!id.matches(Regex("[A-Za-z0-9_-]{1,64}")) || label.length !in 1..48 || payload.length !in 2..1_000_000) return false
        return try {
            val obj = JSONObject(payload)
            if (obj.optInt("schema") != 1 || !obj.has("player") || !obj.has("calendar")) false
            else db.save(id, label, obj.optString("club", "Clube"), payload)
        } catch (_: Exception) { false }
    }
    @JavascriptInterface fun deleteCareer(id: String): Boolean = id.matches(Regex("[A-Za-z0-9_-]{1,64}")) && db.delete(id)
    @JavascriptInterface fun getPreferences(): String = try {
        val p = db.preferences()
        JSONObject().put("textScale", p.getInt("textScale",100)).put("animations",p.getBoolean("animations",true)).put("hints",p.getBoolean("hints",true)).put("sound",p.getInt("sound",50)).toString()
    } catch (_: Exception) { "{\"textScale\":100,\"animations\":true,\"hints\":true,\"sound\":50}" }
    @JavascriptInterface fun savePreferences(payload: String): Boolean = try {
        if (payload.length > 1024) false else {
            val o=JSONObject(payload); val scale=o.optInt("textScale",100); val sound=o.optInt("sound",50)
            if (scale !in 90..140 || sound !in 0..100) false else db.savePreferences(scale,o.optBoolean("animations",true),o.optBoolean("hints",true),sound)
        }
    } catch (_: Exception) { false }
    @JavascriptInterface fun version(): Int = 1
}

internal class CareerDatabase(context: Context) : SQLiteOpenHelper(context, "fce27-careers.db", null, 3) {
    private val prefs = context.getSharedPreferences("fce27-preferences", Context.MODE_PRIVATE)
    override fun onCreate(db: SQLiteDatabase) {
        db.execSQL("CREATE TABLE careers (id TEXT PRIMARY KEY NOT NULL, label TEXT NOT NULL, club TEXT NOT NULL, updated INTEGER NOT NULL, payload TEXT NOT NULL, schema_version INTEGER NOT NULL DEFAULT 3)")
        db.execSQL("CREATE INDEX idx_careers_updated ON careers(updated DESC)")
    }
    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {
        var version = oldVersion
        if (version < 2) {
            db.execSQL("ALTER TABLE careers ADD COLUMN schema_version INTEGER NOT NULL DEFAULT 1")
            version = 2
        }
        if (version < 3) {
            db.execSQL("CREATE INDEX IF NOT EXISTS idx_careers_updated ON careers(updated DESC)")
            db.execSQL("UPDATE careers SET schema_version = 3")
        }
    }
    fun save(id: String, label: String, club: String, payload: String): Boolean {
        val db = writableDatabase
        db.beginTransaction()
        return try {
            db.execSQL("INSERT OR REPLACE INTO careers(id,label,club,updated,payload,schema_version) VALUES(?,?,?,?,?,3)", arrayOf<Any>(id,label,club,System.currentTimeMillis(),payload))
            db.setTransactionSuccessful(); true
        } catch (_: Exception) { false } finally { db.endTransaction() }
    }
    fun load(id: String): String? = readableDatabase.rawQuery("SELECT payload FROM careers WHERE id=?", arrayOf(id)).use { if (it.moveToFirst()) it.getString(0) else null }
    fun delete(id: String): Boolean = writableDatabase.delete("careers", "id=?", arrayOf(id)) > 0
    fun preferences() = prefs
    fun savePreferences(scale: Int, animations: Boolean, hints: Boolean, sound: Int): Boolean = prefs.edit().putInt("textScale",scale).putBoolean("animations",animations).putBoolean("hints",hints).putInt("sound",sound).commit()
    fun listSlots(): JSONArray = readableDatabase.rawQuery("SELECT id,label,club,updated FROM careers ORDER BY updated DESC", null).use { c ->
        val rows = JSONArray(); while (c.moveToNext()) rows.put(JSONObject().put("id",c.getString(0)).put("label",c.getString(1)).put("club",c.getString(2)).put("updated",c.getLong(3))); rows
    }
}
