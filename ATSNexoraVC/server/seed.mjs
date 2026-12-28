import { db, setSetting } from './db.mjs';
import { DEFAULT_BD_RUBRIC } from './ats-engine.mjs';

export const BD_JOB_ID = 'job-bd-intern-nexoravc';

export function seedIfEmpty() {
  const existingJobs = db.prepare('SELECT COUNT(*) as c FROM jobs').get().c;
  if (existingJobs > 0) return;

  const now = new Date().toISOString();

  // Workspace Settings
  const defaults = {
    company_name: 'NexoraVC',
    company_tagline: 'Website Development & Technical Training',
    hiring_email: 'nexoravc@gmail.com',
    default_subject: 'Business Development Intern',
    website_url: '',
    recruiter_name: 'Hiring Team, NexoraVC',
    demo_mode: 'false',
    auto_score: 'true'
  };
  for (const [k, v] of Object.entries(defaults)) setSetting(k, v);

  // Flagship Job provided by NexoraVC (no fake candidates, resumes, interviews, or assignments)
  const bdJob = {
    id: BD_JOB_ID,
    slug: 'business-development-intern',
    title: 'Business Development Intern',
    department: 'Business Development',
    location: 'Remote (Work from Home)',
    work_mode: 'Remote (Work from Home)',
    duration: '1 month initially, with the possibility of extension',
    employment_type: 'Internship',
    stipend: 'Internship Opportunity',
    email_subject: 'Business Development Intern',
    status: 'active',
    target_hires: 1,
    summary: 'We are seeking a proactive intern to support the expansion of our website development and technical training services.',
    responsibilities: [
      'Generate leads for Business Development.',
      'Research startups, companies, colleges, and potential clients.',
      'Reach out to prospects via LinkedIn and email.',
      'Maintain a daily lead tracker and conduct follow-ups with prospects.',
      'Coordinate meetings and assist with proposal preparation.'
    ],
    requirements: [
      'Students and recent graduates with an interest in sales and business growth.',
      'Candidates possessing strong communication, research, and follow-up skills.',
      'Basic knowledge of Excel or Google Sheets is considered a plus.'
    ],
    perks: [],
    hashtags: '#Hiring #BusinessDevelopment #Summer_intern #Internship #WorkFromHome #NexoraVC',
    screening_questions: [
      {
        id: 'sheets_level',
        label: 'Comfort level with Excel / Google Sheets',
        type: 'select',
        options: ['Advanced', 'Intermediate', 'Basic', 'Beginner']
      },
      {
        id: 'outreach_exp',
        label: 'LinkedIn or email outreach experience (if any)',
        type: 'text',
        placeholder: 'Optional'
      },
      {
        id: 'availability',
        label: 'Availability & earliest start date',
        type: 'text',
        placeholder: 'e.g. Available immediately'
      }
    ],
    scoring_rubric: DEFAULT_BD_RUBRIC
  };

  db.prepare(`
    INSERT INTO jobs (id, slug, title, department, location, work_mode, duration, employment_type, stipend, email_subject, status, target_hires, summary, responsibilities, requirements, perks, hashtags, screening_questions, scoring_rubric, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    bdJob.id, bdJob.slug, bdJob.title, bdJob.department, bdJob.location, bdJob.work_mode,
    bdJob.duration, bdJob.employment_type, bdJob.stipend, bdJob.email_subject, bdJob.status,
    bdJob.target_hires, bdJob.summary,
    JSON.stringify(bdJob.responsibilities), JSON.stringify(bdJob.requirements), JSON.stringify(bdJob.perks),
    bdJob.hashtags, JSON.stringify(bdJob.screening_questions), JSON.stringify(bdJob.scoring_rubric),
    now, now
  );

  // Clean reusable email templates (editable / deletable in Settings)
  const templates = [
    {
      id: 'tpl-ack',
      name: 'Application Received',
      category: 'confirmation',
      subject: 'Application Received — {{role}} at {{company}}',
      body: `Hi {{name}},\n\nThank you for applying for the {{role}} role at {{company}} ({{work_mode}}).\n\nWe have received your application and will review it shortly.\n\nRegards,\n{{company}}\n{{reply_email}}`
    },
    {
      id: 'tpl-shortlist',
      name: 'Shortlist Invite',
      category: 'screening',
      subject: 'Shortlisted — {{role}} at {{company}}',
      body: `Hi {{name}},\n\nYou have been shortlisted for the {{role}} role at {{company}}. Please reply to {{reply_email}} with your availability for a quick call.\n\nRegards,\n{{company}}`
    },
    {
      id: 'tpl-interview',
      name: 'Interview Invitation',
      category: 'interview',
      subject: 'Interview Invitation — {{role}} at {{company}}',
      body: `Hi {{name}},\n\nWe would like to invite you for an interview for the {{role}} position at {{company}} ({{work_mode}}, {{duration}}).\n\nPlease confirm your availability by replying to {{reply_email}}.\n\nRegards,\n{{company}}`
    },
    {
      id: 'tpl-offer',
      name: 'Offer Letter',
      category: 'offer',
      subject: 'Offer — {{role}} | {{company}}',
      body: `Hi {{name}},\n\nWe are pleased to offer you the {{role}} position at {{company}} ({{work_mode}}).\nDuration: {{duration}}\n\nPlease reply to {{reply_email}} to confirm your acceptance.\n\nRegards,\n{{company}}`
    },
    {
      id: 'tpl-reject',
      name: 'Application Update',
      category: 'rejection',
      subject: 'Update on your {{role}} application — {{company}}',
      body: `Hi {{name}},\n\nThank you for applying for the {{role}} role at {{company}}. We won't be moving forward at this stage, and we wish you the best in your search.\n\nRegards,\n{{company}}\n{{reply_email}}`
    }
  ];

  const insTpl = db.prepare(`
    INSERT INTO email_templates (id, name, category, subject, body, updated_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  for (const t of templates) {
    insTpl.run(t.id, t.name, t.category, t.subject, t.body, now);
  }
}
