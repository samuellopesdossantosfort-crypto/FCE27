package br.com.fce27

import android.content.Context
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class CareerDatabaseMigrationTest {
    @Test fun upgradesVersionOneWithoutDroppingSaves() {
        val context = ApplicationProvider.getApplicationContext<Context>()
        context.deleteDatabase("fce27-careers.db")
        context.openOrCreateDatabase("fce27-careers.db", Context.MODE_PRIVATE, null).use { db ->
            db.execSQL("CREATE TABLE careers (id TEXT PRIMARY KEY NOT NULL, label TEXT NOT NULL, club TEXT NOT NULL, updated INTEGER NOT NULL, payload TEXT NOT NULL)")
            db.execSQL("INSERT INTO careers(id,label,club,updated,payload) VALUES('old-slot','Carreira antiga','Aurora FC',1,'{}')")
            db.execSQL("PRAGMA user_version = 1")
        }

        val bridge = GameBridge(context)
        val slots = bridge.listSlots()
        assertTrue(slots.contains("old-slot"))
        context.openOrCreateDatabase("fce27-careers.db", Context.MODE_PRIVATE, null).use { db ->
            db.rawQuery("PRAGMA user_version", null).use { cursor ->
                assertTrue(cursor.moveToFirst())
                assertEquals(3, cursor.getInt(0))
            }
            db.rawQuery("SELECT schema_version FROM careers WHERE id='old-slot'", null).use { cursor ->
                assertTrue(cursor.moveToFirst())
                assertEquals(3, cursor.getInt(0))
            }
            db.rawQuery("SELECT name FROM sqlite_master WHERE type='index' AND name='idx_careers_updated'", null).use { cursor ->
                assertTrue(cursor.moveToFirst())
            }
        }
        context.deleteDatabase("fce27-careers.db")
    }
}
