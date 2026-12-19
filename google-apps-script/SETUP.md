# Unified Application, Document Vault & 5-Stage Tracker Setup (₹0 Cost)

Students complete all details and upload documents in **one unified flow** on `apply.html` (no Google login required for students). Submitting posts directly to Google Apps Script (`Code.gs`), which saves uploaded files into a **private Google Drive folder**, logs all answers into a **Google Sheet**, and returns a **verified Application ID + confirmed file list** back to the student.

## Step 1: Create a Google Sheet
1. Open Google Sheets in the Foundation's Google account (`socialhundredfoundation@gmail.com` or dedicated committee account) and create a new spreadsheet (e.g. `Social 100 Scholarships 2026`).
2. You don't need to type column headers manually—`Code.gs` automatically creates the `"Applications"` tab and all headers on the first submission.

## Step 2: Install `Code.gs` & Deploy Web App
1. In the Google Sheet, open **Extensions → Apps Script**.
2. Replace the default code with the contents of `Code.gs` and save.
3. Click **Deploy → New deployment → Type: Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Authorize Drive, Sheets, and Gmail permissions when prompted, then copy the **Web App URL** (`https://script.google.com/macros/s/.../exec`).

> **Privacy note:** `Code.gs` creates a `Social100_Document_Vault` folder in your Google Drive with `PRIVATE` sharing, and each student gets their own private subfolder (`S100-2026-0001 - Student Name`). Uploaded documents never become public.

## Step 3: Connect to the Website
Open `assets/js/i18n.js` and paste your Web App URL into `window.S100_DATA.trackerConfig`:
```js
trackerConfig: {
  appsScriptUrl: "https://script.google.com/macros/s/YOUR_DEPLOY_ID/exec"
}
```
Once set and pushed:
- **`apply.html`** uploads form data + documents atomically and shows **True Verified Confirmation** (`Application ID` + list of saved filenames) only after Drive and Sheets both succeed.
- **`scholarships.html`**'s 5-Stage Tracker queries the exact same `"Applications"` tab live by `Application ID + Date of Birth`.

## Step 4: How the Committee Updates Stages
In the `"Applications"` tab of the Google Sheet, the Selection Committee updates:
- **`Stage`**: `Application Submitted` → `Document Check` → `Home Visit` → `Committee Interview` → `Result`
- **`Document Status`**: `Pending`, `Verified`, or `Action Needed`
- **`Committee Note`**: Any message for the student (e.g., missing document note or Home Visit schedule)
