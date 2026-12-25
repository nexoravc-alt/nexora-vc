/**
 * Connection config linking career.html CV submissions to ATSNexoraVC.
 *
 * - Local testing (when running `npm start` inside C:\Users\supri\ATSNexoraVC):
 *     apiBaseUrl: "http://127.0.0.1:3456"
 * - Live website (after deploying ATSNexoraVC to Render / Railway / VPS):
 *     apiBaseUrl: "https://your-ats-domain.com"
 * - Leave blank ("") before deploying so applicants get a clean email fallback
 *   to nexoravc@gmail.com and no CVs are ever lost.
 */
window.NEXORAVC_ATS_CONFIG = {
  apiBaseUrl: ""
};
