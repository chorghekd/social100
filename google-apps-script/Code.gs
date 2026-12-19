/**
 * Social 100 Foundation — Unified Google Apps Script Backend
 * Handles ONE atomic submission from apply.html (form data + documents)
 * AND powers the 5-Stage Application Tracker on scholarships.html.
 *
 * Stages:
 *  1. "Application Submitted"
 *  2. "Document Check"
 *  3. "Home Visit"
 *  4. "Committee Interview"
 *  5. "Result"
 */

const CONFIG = {
  SHEET_NAME: "Applications",
  VAULT_FOLDER_NAME: "Social100_Document_Vault",
  ID_PREFIX: "S100-2026-"
};

const HEADERS = [
  "Timestamp",
  "Application ID",
  "Stage",
  "Document Status",
  "Committee Note",
  "Full Name",
  "Date of Birth",
  "Email",
  "Aadhaar Area",
  "Student Phone",
  "Parent Phone",
  "10th %",
  "12th %",
  "12th Stream",
  "NEET Score",
  "CET Score",
  "Degree Stream",
  "Degree %",
  "Selected Course",
  "Institute Name & Address",
  "Girls Fee Waiver",
  "Waiver No Reason",
  "Waived Amount",
  "Waiver Balance",
  "Total Course Fee",
  "Govt Concessions",
  "Paid Fee",
  "Pending Fee",
  "Family Total",
  "Family Studying",
  "Family Earners",
  "Mediclaim",
  "Family Business",
  "Business Type",
  "Business Monthly Income",
  "Farmland",
  "Full-Time Farmers",
  "Farm Area",
  "Farm Type",
  "Farm Monthly Income",
  "Four-Wheeler",
  "Four-Wheeler Use",
  "Urban House",
  "Urban House Type",
  "Village House",
  "Village House Type",
  "Father Alive",
  "Father Education",
  "Father Employed",
  "Father Job Type",
  "Father Designation",
  "Father Business",
  "Father Income",
  "Mother Alive",
  "Mother Education",
  "Mother Employed",
  "Mother Job Type",
  "Mother Designation",
  "Mother Business",
  "Mother Income",
  "Other Non-Govt Scholarship",
  "Other Scholarship Amount",
  "Other Scholarship Org",
  "Join Social 100 After Study",
  "Drive Folder URL",
  "Document Links"
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function getOrCreateVaultRoot_() {
  const iter = DriveApp.getFoldersByName(CONFIG.VAULT_FOLDER_NAME);
  if (iter.hasNext()) return iter.next();
  const folder = DriveApp.createFolder(CONFIG.VAULT_FOLDER_NAME);
  folder.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  return folder;
}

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
 * Atomic POST Endpoint from apply.html:
 * Saves uploaded files into private Drive folder + appends row to Sheet,
 * returning { ok: true, applicationId, receivedFiles } ONLY on full success.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "";
    if (!raw) return jsonResponse_({ ok: false, error: "EMPTY_PAYLOAD" });

    const payload = JSON.parse(raw);
    const fields = payload.fields || {};
    const files = Array.isArray(payload.files) ? payload.files : [];

    if (!fields.fullName || !fields.dob || !fields.studentPhone || !fields.selectedCourse) {
      return jsonResponse_({ ok: false, error: "MISSING_REQUIRED_FIELDS" });
    }
    const requiredDocs = ["docIncome", "docMarksheet", "docFeeLetter"];
    const receivedFields = files.map((f) => f.field);
    for (let i = 0; i < requiredDocs.length; i++) {
      if (receivedFields.indexOf(requiredDocs[i]) === -1) {
        return jsonResponse_({ ok: false, error: "MISSING_DOCUMENT_" + requiredDocs[i] });
      }
    }

    const sheet = getOrCreateSheet_();
    const seq = String(sheet.getLastRow()).padStart(4, "0");
    const appId = CONFIG.ID_PREFIX + seq;

    // Create private per-student Drive subfolder
    const vaultRoot = getOrCreateVaultRoot_();
    const safeName = String(fields.fullName).replace(/[^\w\s-]/g, "").trim() || "Applicant";
    const studentFolder = vaultRoot.createFolder(appId + " - " + safeName);
    studentFolder.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);

    const savedUrls = [];
    const receivedFiles = [];
    files.forEach((f) => {
      if (!f || !f.base64 || !f.name) return;
      const bytes = Utilities.base64Decode(f.base64);
      const cleanFileName = f.field + "_" + f.name;
      const blob = Utilities.newBlob(bytes, f.mimeType || "application/octet-stream", cleanFileName);
      const driveFile = studentFolder.createFile(blob);
      driveFile.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
      savedUrls.push(f.field + ": " + driveFile.getUrl());
      receivedFiles.push(f.name);
    });

    const row = [
      new Date(),
      appId,
      "Application Submitted",
      "Pending",
      "",
      fields.fullName || "",
      fields.dob || "",
      fields.email || "",
      fields.aadharArea || "",
      fields.studentPhone || "",
      fields.parentPhone || "",
      fields.pct10th || "",
      fields.pct12th || "",
      fields.stream12th || "",
      fields.neetScore || "",
      fields.cetScore || "",
      fields.degreeStream || "",
      fields.pctDegree || "",
      fields.selectedCourse || "",
      fields.instituteNameAddress || "",
      fields.girlsFeeWaiver || "",
      fields.waiverNoReason || "",
      fields.waiverAmount || "",
      fields.waiverBalance || "",
      fields.totalCourseFee || "",
      fields.govtConcessions || "",
      fields.paidFee || "",
      fields.pendingFee || "",
      fields.familyTotal || "",
      fields.familyStudying || "",
      fields.familyEarners || "",
      fields.hasMediclaim || "",
      fields.hasFamilyBusiness || "",
      fields.businessType || "",
      fields.businessIncome || "",
      fields.hasFarmland || "",
      fields.fullTimeFarmers || "",
      fields.farmArea || "",
      fields.farmType || "",
      fields.farmIncome || "",
      fields.hasFourWheeler || "",
      fields.fourWheelerUse || "",
      fields.hasUrbanHouse || "",
      fields.urbanHouseType || "",
      fields.hasVillageHouse || "",
      fields.villageHouseType || "",
      fields.fatherAlive || "",
      fields.fatherEducation || "",
      fields.fatherEmployed || "",
      fields.fatherJobType || "",
      fields.fatherDesignation || "",
      fields.fatherBusiness || "",
      fields.fatherIncome || "",
      fields.motherAlive || "",
      fields.motherEducation || "",
      fields.motherEmployed || "",
      fields.motherJobType || "",
      fields.motherDesignation || "",
      fields.motherBusiness || "",
      fields.motherIncome || "",
      fields.hasOtherScholarship || "",
      fields.otherScholarshipAmt || "",
      fields.otherScholarshipOrg || "",
      fields.joinAfterStudy || "",
      studentFolder.getUrl(),
      savedUrls.join("\n")
    ];

    sheet.appendRow(row);

    const recipient = String(fields.email || "").trim();
    if (recipient && recipient.indexOf("@") > 0) {
      MailApp.sendEmail({
        to: recipient,
        subject: "Social 100 Foundation — Application & Documents Received (" + appId + ")",
        body:
          "Dear " + fields.fullName + ",\n\n" +
          "Your scholarship application and " + receivedFiles.length + " document(s) have been received.\n" +
          "Application ID: " + appId + "\n" +
          "Uploaded Files: " + receivedFiles.join(", ") + "\n" +
          "Current Stage: Application Submitted\n\n" +
          "You can track your application progress at scholarships.html using your Application ID and Date of Birth.\n\n" +
          "Reminder: Social 100 Foundation strictly follows a Zero-Recommendation policy.\n\n" +
          "— Scholarship Selection Committee, Social 100 Foundation"
      });
    }

    return jsonResponse_({
      ok: true,
      applicationId: appId,
      stage: "Application Submitted",
      receivedFiles: receivedFiles
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    lock.releaseLock();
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

  const idIdx = (map["Application ID"] || 0) - 1;
  const dobIdx = (map["Date of Birth"] || 0) - 1;
  const nameIdx = (map["Full Name"] || 0) - 1;
  const courseIdx = (map["Selected Course"] || 0) - 1;
  const stageIdx = (map["Stage"] || 0) - 1;
  const docIdx = (map["Document Status"] || 0) - 1;
  const noteIdx = (map["Committee Note"] || 0) - 1;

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
