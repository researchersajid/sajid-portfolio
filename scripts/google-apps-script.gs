/**
 * Google Apps Script Web App for saving portfolio contact inquiries directly to Google Sheets.
 *
 * Setup:
 * 1. Create a Google Sheet and open Extensions -> Apps Script.
 * 2. Paste this script and save.
 * 3. Click Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone).
 * 4. Copy the Web App URL into GOOGLE_SHEETS_WEBHOOK_URL in your server environment.
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Submitted At', 'Name', 'Email', 'Mobile / WhatsApp', 'Subject', 'Message']);
  }

  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.submittedAt || new Date().toISOString(),
    data.name || '',
    data.email || '',
    data.phone || 'Not provided',
    data.subject || '',
    data.message || '',
  ]);

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON
  );
}
