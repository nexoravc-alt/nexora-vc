/**
 * Configuration for Google Sign-In & Admin Email Notifications
 * on excel-vba-macro.html ("Export PDF" flow — NO payment gateway, NO Gmail API).
 *
 * 1. googleClientId:
 *      Paste your OAuth 2.0 Web Client ID from Google Cloud Console
 *      (APIs & Services -> Credentials -> OAuth 2.0 Client IDs -> Web application).
 *      Uses basic `openid email profile` scopes ONLY — no Gmail API required!
 *
 * 2. notifyApiUrl:
 *      Optional Cloudflare Worker URL from pdf-export-worker/DEPLOY.md.
 *      When set, verifies the Google ID token server-side and sends an admin
 *      email via Resend. When left blank (""), falls back to FormSubmit AJAX
 *      using adminEmail below (remember to click FormSubmit's one-time
 *      activation email sent to nexoravc@gmail.com).
 *
 * 3. adminEmail:
 *      Recipient inbox notified when a user signs in or exports a PDF.
 */
window.NEXORAVC_PDF_EXPORT_CONFIG = {
  googleClientId: "",
  notifyApiUrl: "",
  adminEmail: "nexoravc@gmail.com"
};
