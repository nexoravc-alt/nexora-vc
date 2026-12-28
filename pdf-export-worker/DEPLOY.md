# Setup Guide — Google Sign-In & Admin Email Notifications for Export PDF

This setup uses **Google Identity Services** (`openid email profile` ONLY — **NO Gmail API** needed) and notifies **`nexoravc@gmail.com`** whenever a visitor signs in to export a PDF or clicks **Export / Save as PDF**.

> **No payment gateway is included.** Users sign in with Google once per browser session, an email alert is sent to admin, and the Export PDF options open immediately.

---

## Step 1: Create a Google OAuth 2.0 Web Client ID (Free, No Gmail API)

1. Open [Google Cloud Console](https://console.cloud.google.com/) and select your project.
2. **Do NOT enable Gmail API.** Go straight to **Google Auth platform → Branding / OAuth consent screen**:
   - App name: `NexoraVC`
   - Support email: `nexoravc@gmail.com`
   - User type: **External**
   - Scopes: only default `openid`, `email`, `profile`
3. Go to **APIs & Services → Credentials → Create credentials → OAuth client ID**:
   - Application type: **Web application**
   - Name: `NexoraVC Website Export PDF`
   - **Authorized JavaScript origins** (add every URL where you test/host the site):
     - `https://nexoravc-alt.github.io`
     - `https://yourdomain.com` *(if using a custom domain)*
     - `http://127.0.0.1:5500` *(for local VS Code Live Server testing)*
     - `http://localhost:5500`
   - *(Note: Google Sign-In does not work from `file://` URLs — always test over `http://localhost` or `https://`.)*
4. Copy the generated **Client ID** (looks like `123456789-abc.apps.googleusercontent.com`).
5. Paste it into `pdf-export-config.js`:
   ```js
   window.NEXORAVC_PDF_EXPORT_CONFIG = {
     googleClientId: "123456789-abc.apps.googleusercontent.com",
     notifyApiUrl: "",
     adminEmail: "nexoravc@gmail.com"
   };
   ```

---

## Step 2: Admin Email Notifications

You have **two ways** to receive email alerts at `nexoravc@gmail.com`:

### Option A — Zero-Backend Immediate Fallback (FormSubmit)
Leave `notifyApiUrl: ""` in `pdf-export-config.js`.
- The website automatically posts login/export alerts to `https://formsubmit.co/ajax/nexoravc@gmail.com`.
- On the very first submission, FormSubmit sends a **one-time confirmation email** to `nexoravc@gmail.com`. Click **Activate Form**, and all future alerts arrive directly.

### Option B — Recommended Verified Backend (Cloudflare Worker + Resend)
For server-side Google ID token verification and reliable branded HTML emails:

1. Create a free account at [resend.com](https://resend.com) (free tier: 3,000 emails/month) and create an API key.
2. From `pdf-export-worker/`, install/login with Wrangler:
   ```bash
   npm install -g wrangler
   wrangler login
   ```
3. Set secrets:
   ```bash
   wrangler secret put GOOGLE_CLIENT_ID
   wrangler secret put RESEND_API_KEY
   ```
4. Deploy:
   ```bash
   wrangler deploy
   ```
5. Copy the deployed URL (e.g., `https://nexoravc-pdf-notify.<subdomain>.workers.dev`) into `pdf-export-config.js`:
   ```js
   window.NEXORAVC_PDF_EXPORT_CONFIG = {
     googleClientId: "123456789-abc.apps.googleusercontent.com",
     notifyApiUrl: "https://nexoravc-pdf-notify.<subdomain>.workers.dev",
     adminEmail: "nexoravc@gmail.com"
   };
   ```
6. Commit & `git push` `pdf-export-config.js`.
