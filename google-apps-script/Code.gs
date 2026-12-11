/**
 * Social 100 Foundation — Google Apps Script Backend
 * Powers:
 *  1) Automatic Application ID generation & email confirmation on Google Form submit
 *  2) Read-only JSON API for the 5-Stage Application Tracker on scholarships.html
 *
 * Stages (exact strings used by the website UI):
 *  1. "Application Submitted"
 *  2. "Document Check"
 *  3. "Home Visit"
 *  4. "Committee Interview"
 *  5. "Result"
 */

const CONFIG = {
  SHEET_NAME: "Form Responses 1", // Change if your response tab has a different name
  ID_PREFIX: "S100-2026-",
  COL_TIMESTAMP: "Timestamp",
  COL_NAME: "Full Name",
  COL_EMAIL: "Email Address",
  COL_PHONE: "Mobile Number",
  COL_DOB: "Date of Birth",
  COL_COURSE: "Course Name",
  // Committee-managed columns (added to the right of Google Form columns)
  COL_APP_ID: "Application ID",
  COL_STAGE: "Stage",
  COL_DOC_STATUS: "Document Status",
  COL_NOTE: "Committee Note"
};

function getHeaderMap_(sheet) {
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const map = {};
  headers.forEach((h, i) => {
    map[String(h).trim()] = i + 1;
  });
  return map;
}

function normalizeDob_(val) {
  if (!val) return "";
  if (val instanceof Date) {
    return Utilities.formatDate(val, Session.getScriptTimeZone(), "yyyy-MM-dd");
  }
  return String(val).trim().slice(0, 10);
}

function maskName_(fullName) {
  const parts = String(fullName || "").trim().split(/\s+/);
  return parts
    .map((p) => (p.length <= 2 ? p : p.slice(0, 2) + "*".repeat(Math.min(4, p.length - 2))))
    .join(" ");
}

/**
 * Installable Trigger: Run "From spreadsheet -> On form submit"
 */
function onFormSubmit(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) return;

  const row = e && e.range ? e.range.getRow() : sheet.getLastRow();
  const map = getHeaderMap_(sheet);

  const appIdCol = map[CONFIG.COL_APP_ID];
  const stageCol = map[CONFIG.COL_STAGE];
  const docCol = map[CONFIG.COL_DOC_STATUS];

  if (!appIdCol || !stageCol || !docCol) {
    throw new Error("Missing committee columns: Application ID, Stage, Document Status");
  }

  const existingId = sheet.getRange(row, appIdCol).getValue();
  if (existingId) return;

  const seq = String(row - 1).padStart(4, "0");
  const appId = CONFIG.ID_PREFIX + seq;

  sheet.getRange(row, appIdCol).setValue(appId);
  sheet.getRange(row, stageCol).setValue("Application Submitted");
  sheet.getRange(row, docCol).setValue("Pending");

  const emailCol = map[CONFIG.COL_EMAIL];
  const nameCol = map[CONFIG.COL_NAME];
  if (emailCol) {
    const recipient = String(sheet.getRange(row, emailCol).getValue() || "").trim();
    const name = nameCol ? String(sheet.getRange(row, nameCol).getValue() || "") : "Student";
    if (recipient && recipient.indexOf("@") > 0) {
      MailApp.sendEmail({
        to: recipient,
        subject: "Social 100 Foundation — Application Received (" + appId + ")",
        body:
          "Dear " + name + ",\n\n" +
          "Your scholarship application and documents have been received.\n" +
          "Application ID: " + appId + "\n" +
          "Current Stage: Application Submitted\n\n" +
          "You can track your application progress on social100foundation.org/scholarships.html using your Application ID and Date of Birth.\n\n" +
          "Reminder: Social 100 Foundation strictly follows a Zero-Recommendation policy.\n\n" +
          "— Scholarship Selection Committee, Social 100 Foundation"
      });
    }
  }
}

/**
 * Web App Endpoint: GET ?appId=S100-2026-0001&dob=2005-08-15
 * Returns only the matching applicant's non-sensitive status.
 */
function doGet(e) {
  const params = (e && e.parameter) || {};
  const appId = String(params.appId || "").trim().toUpperCase();
  const dob = String(params.dob || "").trim();

  if (!appId || !dob) {
    return jsonResponse_({ ok: false, error: "MISSING_PARAMS" });
  }

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) {
    return jsonResponse_({ ok: false, error: "NOT_FOUND" });
  }

  const map = getHeaderMap_(sheet);
  const data = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();

  const idIdx = (map[CONFIG.COL_APP_ID] || 0) - 1;
  const dobIdx = (map[CONFIG.COL_DOB] || 0) - 1;
  const nameIdx = (map[CONFIG.COL_NAME] || 0) - 1;
  const courseIdx = (map[CONFIG.COL_COURSE] || 0) - 1;
  const stageIdx = (map[CONFIG.COL_STAGE] || 0) - 1;
  const docIdx = (map[CONFIG.COL_DOC_STATUS] || 0) - 1;
  const noteIdx = (map[CONFIG.COL_NOTE] || 0) - 1;

  for (let i = 0; i < data.length; i++) {
    const row = data[i];
    const rowId = String(row[idIdx] || "").trim().toUpperCase();
    const rowDob = normalizeDob_(row[dobIdx]);
    if (rowId === appId && rowDob === dob) {
      return jsonResponse_({
        ok: true,
        applicationId: rowId,
        applicant: maskName_(row[nameIdx]),
        course: courseIdx >= 0 ? String(row[courseIdx] || "") : "",
        stage: stageIdx >= 0 ? String(row[stageIdx] || "Application Submitted") : "Application Submitted",
        docStatus: docIdx >= 0 ? String(row[docIdx] || "Pending") : "Pending",
        note: noteIdx >= 0 ? String(row[noteIdx] || "") : ""
      });
    }
  }

  return jsonResponse_({ ok: false, error: "NOT_FOUND" });
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
