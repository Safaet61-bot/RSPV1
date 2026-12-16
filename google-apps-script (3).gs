/**
 * ============================================================
 *  RSVP  →  GOOGLE SHEET   (Safaet & Rinvi Reception)
 * ------------------------------------------------------------
 *  Paste this whole file into Google Apps Script
 *  (Extensions → Apps Script inside your Google Sheet),
 *  then Deploy → New deployment → Web app
 *       Execute as      : Me
 *       Who has access  : Anyone
 *  Copy the /exec URL and paste it into index.html → CONFIG.SHEET_URL
 * ============================================================
 */

var SHEET_NAME = 'RSVP';

/** Runs every time someone submits the form on the website. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);                      // stop two people overwriting each other
  try {
    var sheet = getSheet_();
    var d = {};

    // The site sends JSON; also accept normal form posts just in case.
    if (e && e.postData && e.postData.contents) {
      try { d = JSON.parse(e.postData.contents); } catch (err) { d = e.parameter || {}; }
    } else if (e && e.parameter) {
      d = e.parameter;
    }

    sheet.appendRow([
      new Date(),                                   // Timestamp
      d.name      || '',                            // Name
      "'" + (d.phone || ''),                        // Phone (' keeps 01... intact)
      d.attending || '',                            // Attending
      d.guests    || '',                            // Guests
      d.side      || '',                            // Side
      d.message   || ''                             // Message
    ]);

    return json_({ result: 'success' });
  } catch (err) {
    return json_({ result: 'error', message: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Lets you open the web-app URL in a browser to check it is alive. */
function doGet() {
  return json_({ result: 'ok', message: 'RSVP endpoint is running.' });
}

/** Creates the sheet + header row the first time. */
function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp','Name','Phone','Attending','Guests','Side','Message']);
    var h = sheet.getRange(1, 1, 1, 7);
    h.setFontWeight('bold')
     .setBackground('#5E1420')
     .setFontColor('#F2DCA6');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 160);
    sheet.setColumnWidth(2, 200);
    sheet.setColumnWidth(3, 140);
    sheet.setColumnWidth(7, 320);
  }
  return sheet;
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** OPTIONAL: run this once from the editor to confirm it writes a test row. */
function testWrite() {
  doPost({ postData: { contents: JSON.stringify({
    name: 'Test Guest', phone: '01700000000', attending: 'Yes',
    guests: '2', side: 'Groom', message: 'Test row — delete me.'
  })}});
}
