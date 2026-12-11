# Digital Document Vault & 5-Stage Tracker Setup (₹0 Cost)

This setup uses **Google Forms + Google Drive + Google Sheets + Google Apps Script** so students upload documents into a private Foundation Drive folder and track their 5-stage progress directly on `scholarships.html`.

## Step 1: Create the Google Form (Document Vault)
In the Foundation's Google account (`socialhundredfoundation@gmail.com` or dedicated committee account), create a Google Form with these exact question titles:
1. `Full Name` (Short answer, required)
2. `Email Address` (Short answer, required)
3. `Mobile Number` (Short answer, required)
4. `Date of Birth` (Date, required — used to verify student status lookups)
5. `District` (Multiple choice: Pune / Satara / Solapur / Nashik / Ahilyanagar)
6. `Course Name` (Short answer, required)
7. `Income Certificate` (File upload — PDF/Image, max 10 MB; recommend <= 2 MB)
8. `Latest Mark Sheets` (File upload — PDF/Image)
9. `College Fee Letter` (File upload — PDF/Image)
10. `Orphan / Single-Parent Certificate (if applicable)` (File upload — optional)

> **Privacy check:** In the Google Form's linked Drive folder, keep sharing set to **Restricted** (only Selection Committee members). Uploaded files never become public.

## Step 2: Prepare the Linked Google Sheet
1. Open the Form's **Responses** tab → click **Link to Sheets** → create a new spreadsheet.
2. In Row 1, to the right of the Form columns, add these 4 exact column headers:
   - `Application ID`
   - `Stage`
   - `Document Status`
   - `Committee Note`
3. For `Stage`, you can add Sheet Data Validation dropdown with these 5 exact values:
   - `Application Submitted`
   - `Document Check`
   - `Home Visit`
   - `Committee Interview`
   - `Result`
4. For `Document Status`, suggested values: `Pending`, `Verified`, `Action Needed`.

## Step 3: Install `Code.gs` & Deploy Web App
1. In the Google Sheet, open **Extensions → Apps Script**.
2. Replace the default code with the contents of `Code.gs`.
3. Click **Triggers** (alarm clock icon) → **Add Trigger**:
   - Function: `onFormSubmit`
   - Event source: `From spreadsheet`
   - Event type: `On form submit`
   - Save and authorize permissions.
4. Click **Deploy → New deployment → Type: Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** and copy the Web App URL (`https://script.google.com/macros/s/.../exec`).

## Step 4: Connect to the Website
Open `assets/js/i18n.js` and fill in `window.S100_DATA.trackerConfig`:
```js
trackerConfig: {
  googleFormUrl: "https://forms.gle/YOUR_FORM_LINK",
  appsScriptUrl: "https://script.google.com/macros/s/YOUR_DEPLOY_ID/exec"
}
```
Once those two URLs are set and redeployed, the **Upload Documents** button opens your live Google Form and the **5-Stage Tracker** queries your Google Sheet live!
