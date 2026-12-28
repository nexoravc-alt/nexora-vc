// Zero-dependency Resume Text Extractor (TXT/MD, DOCX, basic PDF)
// + Weighted ATS Keyword Scoring Engine & Raw Email/CV Auto-Parser.

import zlib from 'node:zlib';
import path from 'node:path';

/**
 * Extract readable text from an uploaded resume buffer (.txt, .md, .docx, .pdf).
 */
export function extractTextFromResume(buffer, originalName = '') {
  const ext = path.extname(originalName).toLowerCase();
  try {
    if (ext === '.txt' || ext === '.md' || ext === '.csv') {
      return cleanExtractedText(buffer.toString('utf8'));
    }
    if (ext === '.docx') {
      return cleanExtractedText(extractDocxText(buffer));
    }
    if (ext === '.pdf') {
      return cleanExtractedText(extractPdfText(buffer));
    }
  } catch (err) {
    console.warn(`Resume extraction warning for ${originalName}:`, err.message);
  }
  return '';
}

function cleanExtractedText(text) {
  return String(text || '')
    .replace(/\u0000/g, ' ')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, 60000);
}

/**
 * Minimal ZIP central-directory reader to pull word/document.xml out of a .docx file.
 */
function extractDocxText(buf) {
  // Find End of Central Directory (EOCD) signature 0x06054b50
  let eocdOffset = -1;
  const minOffset = Math.max(0, buf.length - 65557);
  for (let i = buf.length - 22; i >= minOffset; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) return '';

  const cdCount = buf.readUInt16LE(eocdOffset + 10);
  let cdOffset = buf.readUInt32LE(eocdOffset + 16);

  const xmlParts = [];
  for (let i = 0; i < cdCount; i++) {
    if (cdOffset + 46 > buf.length || buf.readUInt32LE(cdOffset) !== 0x02014b50) break;
    const method = buf.readUInt16LE(cdOffset + 10);
    const compSize = buf.readUInt32LE(cdOffset + 20);
    const nameLen = buf.readUInt16LE(cdOffset + 28);
    const extraLen = buf.readUInt16LE(cdOffset + 30);
    const commentLen = buf.readUInt16LE(cdOffset + 32);
    const localOffset = buf.readUInt32LE(cdOffset + 42);
    const entryName = buf.subarray(cdOffset + 46, cdOffset + 46 + nameLen).toString('utf8');

    if (/^word\/(document|header\d+|footer\d+)\.xml$/i.test(entryName)) {
      if (localOffset + 30 <= buf.length && buf.readUInt32LE(localOffset) === 0x04034b50) {
        const lNameLen = buf.readUInt16LE(localOffset + 26);
        const lExtraLen = buf.readUInt16LE(localOffset + 28);
        const dataStart = localOffset + 30 + lNameLen + lExtraLen;
        const compData = buf.subarray(dataStart, dataStart + compSize);
        let xmlBuf = compData;
        if (method === 8) {
          xmlBuf = zlib.inflateRawSync(compData);
        }
        xmlParts.push(xmlBuf.toString('utf8'));
      }
    }

    cdOffset += 46 + nameLen + extraLen + commentLen;
  }

  return xmlParts
    .map(xml =>
      xml
        .replace(/<\/w:p>/g, '\n')
        .replace(/<w:tab[^>]*\/>/g, ' ')
        .replace(/<w:br[^>]*\/>/g, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
    )
    .join('\n');
}

/**
 * Best-effort PDF text extractor (supports uncompressed & FlateDecode streams).
 */
function extractPdfText(buf) {
  const raw = buf.toString('latin1');
  const chunks = [];
  const streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let match;
  let count = 0;

  while ((match = streamRegex.exec(raw)) !== null && count < 80) {
    count++;
    const streamBytes = Buffer.from(match[1], 'latin1');
    let content = '';
    try {
      const inflated = zlib.inflateSync(streamBytes);
      content = inflated.toString('latin1');
    } catch {
      content = match[1];
    }

    // Extract text inside PDF (...) Tj and [...] TJ operators
    if (content.includes('Tj') || content.includes('TJ')) {
      const tjMatches = content.match(/\(([^()\\]*(?:\\.[^()\\]*)*)\)\s*Tj/g) || [];
      for (const m of tjMatches) {
        const inner = m.slice(1, m.lastIndexOf(')'));
        chunks.push(decodePdfString(inner));
      }
      const tjArrMatches = content.match(/\[([\s\S]*?)\]\s*TJ/g) || [];
      for (const arr of tjArrMatches) {
        const innerStrings = arr.match(/\(([^()\\]*(?:\\.[^()\\]*)*)\)/g) || [];
        const line = innerStrings.map(s => decodePdfString(s.slice(1, -1))).join('');
        if (line.trim()) chunks.push(line);
      }
    }
  }

  const joined = chunks.join(' ');
  // Filter mostly printable ASCII text
  if (joined.length > 20) {
    return joined.replace(/[^\x20-\x7E\n]/g, ' ');
  }

  // Fallback: grab long readable sequences directly
  const readable = raw.match(/[A-Za-z0-9@._+\-/,:; ]{6,}/g) || [];
  return readable
    .filter(s => !/obj|endobj|stream|FlateDecode|Font|Catalog|MediaBox|Type|Parent|Resources/i.test(s))
    .join(' ')
    .slice(0, 8000);
}

function decodePdfString(str) {
  return str
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, ' ')
    .replace(/\\t/g, ' ')
    .replace(/\\\(/g, '(')
    .replace(/\\\)/g, ')')
    .replace(/\\\\/g, '\\')
    .replace(/\\([0-7]{1,3})/g, (_, oct) => String.fromCharCode(parseInt(oct, 8)));
}

/**
 * Default NexoraVC Business Development Intern scoring profile.
 */
export const DEFAULT_BD_RUBRIC = {
  categories: [
    {
      id: 'bd_sales',
      label: 'BD & Sales Core',
      weight: 35,
      keywords: [
        'lead generation', 'lead gen', 'business development', 'sales', 'prospecting',
        'cold email', 'cold outreach', 'outreach', 'follow-up', 'follow up',
        'b2b', 'client acquisition', 'pipeline', 'pitch', 'proposal', 'conversion'
      ]
    },
    {
      id: 'domain_fit',
      label: 'Domain & Market Fit',
      weight: 25,
      keywords: [
        'startup', 'startups', 'college', 'colleges', 'campus', 'university',
        'website development', 'web development', 'web dev', 'technical training',
        'edtech', 'saas', 'it services', 'workshop', 'partnerships', 'b2c', 'agency'
      ]
    },
    {
      id: 'tools_ops',
      label: 'Tools & Trackers',
      weight: 20,
      keywords: [
        'excel', 'google sheets', 'spreadsheet', 'spreadsheets', 'linkedin',
        'crm', 'hubspot', 'notion', 'airtable', 'email marketing', 'apollo',
        'sales navigator', 'tracker', 'data entry', 'ms office', 'powerpoint', 'canva'
      ]
    },
    {
      id: 'comm_profile',
      label: 'Communication & Profile',
      weight: 20,
      keywords: [
        'communication', 'research', 'market research', 'negotiation', 'presentation',
        'student', 'graduate', 'fresher', 'internship', 'intern', 'remote',
        'proactive', 'self-starter', 'analytical', 'coordination', 'teamwork', 'marketing'
      ]
    }
  ]
};

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeText(str) {
  return String(str || '').toLowerCase();
}

/**
 * Score a candidate against a job's rubric & keywords.
 * Returns { score, grade, breakdown, matchedKeywords, missingKeywords }.
 */
export function scoreCandidate(candidate, job) {
  let rubric = DEFAULT_BD_RUBRIC;
  if (job && job.scoring_rubric) {
    try {
      const parsed = typeof job.scoring_rubric === 'string'
        ? JSON.parse(job.scoring_rubric)
        : job.scoring_rubric;
      if (parsed && Array.isArray(parsed.categories) && parsed.categories.length) {
        rubric = parsed;
      }
    } catch {
      // fallback to default
    }
  }

  // Build searchable corpus from resume text, screening answers, tags, bio, education
  const answersText = (() => {
    if (!candidate.screening_answers) return '';
    try {
      const obj = typeof candidate.screening_answers === 'string'
        ? JSON.parse(candidate.screening_answers)
        : candidate.screening_answers;
      return Object.values(obj || {}).join(' ');
    } catch {
      return String(candidate.screening_answers);
    }
  })();

  const tagsText = Array.isArray(candidate.tags)
    ? candidate.tags.join(' ')
    : String(candidate.tags || '');

  const corpus = normalizeText([
    candidate.resume_text || '',
    candidate.cover_note || '',
    answersText,
    tagsText,
    candidate.college || '',
    candidate.degree || '',
    candidate.current_status || '',
    candidate.linkedin_url ? 'linkedin' : '',
    candidate.portfolio_url ? 'portfolio' : '',
    candidate.experience_level || ''
  ].join(' \n '));

  const matchedSet = new Set();
  const missingSet = new Set();
  const breakdown = [];
  let weightedTotal = 0;
  let totalWeight = 0;

  for (const cat of rubric.categories) {
    const kws = Array.isArray(cat.keywords) ? cat.keywords : [];
    const weight = Number(cat.weight) || 0;
    totalWeight += weight;

    const matched = [];
    const missing = [];

    for (const kw of kws) {
      const cleanKw = String(kw).trim().toLowerCase();
      if (!cleanKw) continue;
      const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegex(cleanKw)}(?:s|es|ed|ing)?([^a-z0-9]|$)`, 'i');
      if (pattern.test(corpus)) {
        matched.push(kw);
        matchedSet.add(kw);
      } else {
        missing.push(kw);
        missingSet.add(kw);
      }
    }

    // Nuanced concave curve so scores spread naturally across 30–96 instead of clustering at 99
    const targetHit = Math.max(3, Math.ceil(kws.length * 0.45));
    const rawRatio = kws.length ? Math.min(1, matched.length / targetHit) : 0.4;
    let catScore = matched.length === 0 ? 10 : Math.min(96, Math.round(Math.pow(rawRatio, 0.78) * 84 + 8));

    // Domain bonuses inside relevant categories
    if (cat.id === 'tools_ops' && /excel|google sheets|spreadsheet/i.test(corpus)) {
      catScore = Math.min(97, catScore + 4);
    }
    if (cat.id === 'comm_profile') {
      if (candidate.linkedin_url) catScore = Math.min(97, catScore + 3);
      if (candidate.college) catScore = Math.min(97, catScore + 2);
      if (candidate.cover_note && candidate.cover_note.length > 60) catScore = Math.min(97, catScore + 2);
    }

    weightedTotal += catScore * weight;
    breakdown.push({
      id: cat.id,
      label: cat.label,
      weight,
      score: catScore,
      matchedCount: matched.length,
      totalKeywords: kws.length,
      matched,
      missing: missing.slice(0, 8)
    });
  }

  let finalScore = totalWeight > 0 ? Math.round(weightedTotal / totalWeight) : 50;

  // Profile completeness micro-bonus (up to +3)
  let completeness = 0;
  if (candidate.email) completeness += 1;
  if (candidate.phone) completeness += 1;
  if (candidate.linkedin_url) completeness += 1;
  if (candidate.resume_text && candidate.resume_text.length > 120) completeness += 1;
  finalScore = Math.min(98, Math.max(12, finalScore + Math.min(3, completeness) - (corpus.trim().length < 25 ? 25 : 0)));

  const grade =
    finalScore >= 85 ? 'Strong Match'
      : finalScore >= 70 ? 'Good Match'
      : finalScore >= 52 ? 'Potential Fit'
      : 'Needs Review';

  return {
    score: finalScore,
    grade,
    breakdown,
    matchedKeywords: Array.from(matchedSet),
    missingKeywords: Array.from(missingSet).slice(0, 12)
  };
}

/**
 * Parse raw pasted text (e.g. an email forwarded to nexoravc@gmail.com or raw CV text)
 * and auto-extract candidate fields.
 */
export function parseRawCandidateText(rawText) {
  const text = String(rawText || '').trim();
  const emailMatch = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.exec(text);
  const phoneMatch = /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3,5}\)?[\s.-]?)?\d{3,5}[\s.-]?\d{4,5}/.exec(text);
  const linkedinMatch = /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9\-_%]+\/?/i.exec(text);
  const portfolioMatch = /(?:https?:\/\/)?(?:github\.com|behance\.net|notion\.site|linktr\.ee|[\w-]+\.(?:vercel\.app|netlify\.app|io|me|dev))\/[^\s,)]*/i.exec(text);

  // Guess full name from explicit label or first clean line
  let name = '';
  const nameLabel = /(?:name|candidate|from|regards|thanks,?)\s*[:\-]?\s*([A-Z][a-zA-Z]+(?:\s+[A-Z][a-zA-Z.]+){1,2})/m.exec(text);
  if (nameLabel && !/NexoraVC|Business Development|Intern/i.test(nameLabel[1])) {
    name = nameLabel[1].trim();
  } else {
    const lines = text.split(/\n+/).map(l => l.trim()).filter(Boolean);
    for (const line of lines.slice(0, 5)) {
      if (line.length >= 3 && line.length <= 42 && /^[A-Za-z][A-Za-z .'-]+$/.test(line) &&
          !/subject|resume|curriculum|business development|intern|nexora|email|phone|hello|dear/i.test(line)) {
        name = line;
        break;
      }
    }
  }
  if (!name && emailMatch) {
    name = emailMatch[0].split('@')[0].replace(/[._\-0-9]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()).trim();
  }

  // College guess
  let college = '';
  const collegeMatch = /([A-Z][A-Za-z0-9 &.,'-]{2,60}(?:University|College|Institute|IIT|NIT|IIIT|BITS|School of [A-Za-z]+))/m.exec(text);
  if (collegeMatch) college = collegeMatch[1].trim();

  // Grad year guess
  const yearMatch = /\b(202[0-9]|2030)\b/.exec(text);
  const grad_year = yearMatch ? yearMatch[1] : '';

  // Detect skills/tags
  const skillDict = [
    ['Lead Generation', /lead\s*gen(eration)?/i],
    ['LinkedIn Outreach', /linkedin/i],
    ['Cold Emailing', /cold\s*(email|outreach|call)/i],
    ['Excel / Sheets', /excel|google\s*sheets|spreadsheet/i],
    ['B2B Sales', /\bb2b\b|sales/i],
    ['Market Research', /research/i],
    ['CRM', /\bcrm\b|hubspot|apollo|sales navigator/i],
    ['Proposal Writing', /proposal|pitch/i],
    ['Web Dev Aware', /web\s*dev|website\s*dev|html|react/i],
    ['EdTech / Training', /training|edtech|workshop|campus/i],
    ['Communication', /communication|presentation/i],
    ['Canva / Decks', /canva|powerpoint|deck/i]
  ];
  const tags = skillDict.filter(([, rx]) => rx.test(text)).map(([label]) => label);

  // Clean phone number check (avoid grabbing years or zip codes)
  let phone = '';
  if (phoneMatch) {
    const digits = phoneMatch[0].replace(/\D/g, '');
    if (digits.length >= 10 && digits.length <= 13) {
      phone = phoneMatch[0].trim();
    }
  }

  let linkedin_url = linkedinMatch ? linkedinMatch[0] : '';
  if (linkedin_url && !/^https?:\/\//i.test(linkedin_url)) {
    linkedin_url = 'https://' + linkedin_url;
  }

  let portfolio_url = portfolioMatch ? portfolioMatch[0] : '';
  if (portfolio_url && !/^https?:\/\//i.test(portfolio_url)) {
    portfolio_url = 'https://' + portfolio_url;
  }

  return {
    name,
    email: emailMatch ? emailMatch[0].toLowerCase() : '',
    phone,
    linkedin_url,
    portfolio_url,
    college,
    grad_year,
    tags,
    resume_text: text
  };
}
