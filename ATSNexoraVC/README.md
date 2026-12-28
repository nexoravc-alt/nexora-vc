# NexoraVC ATS — Talent & Pipeline OS

A zero-dependency, full-stack **Applicant Tracking System (ATS)** & **Public Careers Portal** tailored for **NexoraVC** and its **Business Development Intern** hiring campaign (Website Development & Technical Training expansion).

## Highlights

- **Zero External Dependencies**: Runs directly on Node.js (`>=22.5`, built-in `node:sqlite` + `http` + `zlib`) with persistent local SQLite storage (`data/nexoravc-ats.db`) and secure CV uploads (`uploads/`).
- **Flagship Role Pre-Loaded**: *Business Development Intern | NexoraVC* — Remote (Work from Home), 1 month initially with possibility of extension, full responsibilities, requirements, screening questions, hashtags, and `nexoravc@gmail.com` application instructions.
- **Weighted ATS Resume Scoring Engine**: Parses `.pdf`, `.docx`, `.txt`, and `.md` CVs (plus raw email bodies) and computes a transparent 0–100 match score across *BD & Sales Core*, *Domain & Market Fit*, *Tools & Trackers*, and *Communication & Profile* — with live green keyword highlighting inside the candidate viewer.
- **Drag-and-Drop Kanban Pipeline**: Move candidates smoothly across *Applied → Screening → Shortlisted → Assignment → Interview → Offer / Hired* (plus a *Rejected / Archived* dropzone).
- **Candidate 360° Slide-Over Drawer**: ATS score ring, keyword chips, screening answers, PDF/text CV viewer, 5-criteria evaluation scorecard, internal timeline notes, and pre-built **Email Templates** with one-click copy, `mailto:`, and timeline logging.
- **Interviews & 48-Hr BD Assignment Tracker**: Schedule screening calls and review practical lead-generation Google Sheet tasks (`leads_count`, sheet URL, outreach message draft, score, feedback).
- **JD & Social Post Studio**: One-click formatted job posts for **LinkedIn**, **WhatsApp / College Groups**, **Email Announcements**, and **Short / Instagram Captions** — toggle between your exact crisp JD or enhanced high-conversion copy.
- **Public Careers & Application Portal (`/#/apply`)**: Branded NexoraVC apply page where candidates submit directly into your ATS pipeline (or copy the `nexoravc@gmail.com` + subject line instructions).
- **Analytics, CSV Import/Export & JSON Backup**: Funnel conversion bars, 14-day applicant trend chart, score distribution, source ROI table, and talent-pool skill strengths & gaps.
- **Light & Dark Mode** + Keyboard Shortcuts (`/` search, `N` new candidate, `1–7` switch views, `Esc` close drawer).

## Quick Start

```bash
npm start
```

Then open:
- **Recruiter ATS**: `http://127.0.0.1:3456/`
- **Public Careers Portal**: `http://127.0.0.1:3456/#/apply`

> **Tip:** The ATS starts with 10 clearly marked **Sample** Business Development Intern profiles so every chart, Kanban stage, and scorecard is populated immediately. When you're ready for live hiring, go to **Settings → Clear All Sample Data** to keep only your real applicants.

## Email-to-ATS Workflow

For candidates emailing CVs to **nexoravc@gmail.com** with subject **`Business Development Intern`**:
1. Click **Paste CV** in the top bar.
2. Paste the email body or drag-and-drop their `.pdf` / `.docx` / `.txt` resume.
3. Review the auto-extracted name, email, phone, college, tags, and ATS match score.
4. Click **Save & Auto-Score** to add them straight to your pipeline.

## Project Structure

```
server/
  index.mjs         HTTP server, static files & REST API
  db.mjs            SQLite schema & helpers
  ats-engine.mjs    Resume text extractor, ATS scorer & email parser
  multipart.mjs     Safe zero-dependency multipart upload parser
  seed.mjs          NexoraVC JD, email templates & sample data
public/
  index.html        App shell
  favicon.svg       NexoraVC brand mark
  css/styles.css    Design system (light & dark mode)
  js/app.js         Router, state & keyboard shortcuts
  js/views/         Dashboard, Pipeline, Candidates, Drawer, Jobs,
                    Interviews, Analytics, Settings, Modals & Portal
```
