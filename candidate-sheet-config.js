/**
 * Google Sheets sync config for the Candidate Details Enquiry Form
 * (candidate-details-demo.html).
 *
 * Linked Sheet:
 *   https://docs.google.com/spreadsheets/d/1-rXmtvbTJa1RSSDwD4E3LpZ0j_qlnt4IpSdkrLgZanc/edit?usp=sharing
 *
 * One-time setup (60 seconds):
 *   1. Open your Google Sheet -> Extensions -> Apps Script.
 *   2. Paste the doPost(e) script provided and click Save.
 *   3. Click Deploy -> New deployment -> Web app
 *        - Execute as: Me
 *        - Who has access: Anyone
 *      Copy the generated Web app URL (ends with /exec).
 *   4. Paste that /exec URL into `webAppUrl` below, commit & push.
 */
window.NEXORAVC_CANDIDATE_SHEET_CONFIG = {
  sheetId: "1-rXmtvbTJa1RSSDwD4E3LpZ0j_qlnt4IpSdkrLgZanc",
  sheetUrl: "https://docs.google.com/spreadsheets/d/1-rXmtvbTJa1RSSDwD4E3LpZ0j_qlnt4IpSdkrLgZanc/edit?usp=sharing",
  webAppUrl: "https://script.google.com/macros/s/AKfycbyUQ4UPyv4ZB2mHTWZEQkpUzezDj4TcHPX4AWPiAec84479g0VdWTEWMhsi9C84aIC38A/exec"
};
