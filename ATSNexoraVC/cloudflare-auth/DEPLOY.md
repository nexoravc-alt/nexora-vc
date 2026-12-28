# Deploy NexoraVC Admin Auth on Cloudflare Workers (Free Tier)

This Worker provides real backend authentication (`PBKDF2-SHA256`, timing-safe checks, HMAC-signed `HttpOnly; Secure` cookies, rate limiting, and strict CORS) for `admin.html`.

## 1. Install Wrangler & Log In
```bash
npm install -g wrangler
wrangler login
```

## 2. Generate Your Salt, Password Hash & Session Secret
Run this locally (replace `YOUR_PASSWORD` with your chosen password):
```bash
node -e "
const c = require('node:crypto');
const salt = c.randomBytes(16).toString('hex');
const hash = c.pbkdf2Sync('YOUR_PASSWORD', Buffer.from(salt, 'hex'), 100000, 32, 'sha256').toString('hex');
const secret = c.randomBytes(32).toString('hex');
console.log({ salt, hash, secret });
"
```

## 3. Set Cloudflare Secrets
From `C:\Users\supri\ATSNexoraVC\cloudflare-auth`:
```bash
wrangler secret put ADMIN_ID
wrangler secret put ADMIN_SALT
wrangler secret put ADMIN_PASSWORD_HASH
wrangler secret put SESSION_SECRET
```

## 4. Deploy Worker
```bash
wrangler deploy
```
Copy the returned URL, e.g. `https://nexoravc-auth.<your-subdomain>.workers.dev`.

## 5. Connect Your Website
Open `C:\Users\supri\Downloads\nexoravc_mes_website\admin-config.js` and paste the URL:
```js
window.NEXORAVC_ADMIN_CONFIG = {
  authApiUrl: "https://nexoravc-auth.<your-subdomain>.workers.dev"
};
```
Then `git push` `admin-config.js` — `admin.html` will automatically switch to live **Cloudflare Worker** backend authentication!

> **Optional cleanup after Worker is live:** Remove the `FALLBACK_HASH` block in `admin.html` so zero password hashes exist in frontend code.
