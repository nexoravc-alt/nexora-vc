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
  const gmailMatch = /[a-zA-Z0-9._%+-]+@gmail\.com/i.exec(text);
  const emailMatch = gmailMatch || /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.exec(text);
  const phoneMatches = text.match(/(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3,5}\)?[\s.-]?)?\d{3,5}[\s.-]?\d{4,5}/g) || [];
  const linkedinMatch = /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9\-_%]+\/?/i.exec(text);
  const portfolioMatch = /(?:https?:\/\/)?(?:github\.com|behance\.net|notion\.site|linktr\.ee|[\w-]+\.(?:vercel\.app|netlify\.app|io|me|dev))\/[^\s,)]*/i.exec(text);

  // Guess full name from explicit label or first clean line
  let name = '';
  const nameLabel = /(?:name|candidate|from|regards|thanks,?)\s*[:\-]?\s*([A-Z][a-zA-Z]+(?:\s+[A-Z][a-zA-Z.]+){1,2})/m.exec(text);
  if (nameLabel && !/NexoraVC|Business Development|Intern/i.test(nameLabel[1])) {
    name = nameLabel[1].trim();
  } else {
    const lines = text.split(/\n+/).map(l => l.trim()).filter(Boolean);
    for (const line of lines.slice(0, 6)) {
      if (line.length >= 3 && line.length <= 42 && /^[A-Za-z][A-Za-z .'-]+$/.test(line) &&
          !/subject|resume|curriculum|vitae|business development|intern|nexora|email|phone|hello|dear|profile|summary|objective|education/i.test(line)) {
        name = line;
        break;
      }
    }
  }
  if (!name && emailMatch) {
    name = emailMatch[0].split('@')[0].replace(/[._\-0-9]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()).trim();
  }

  // Education / Degree detection
  const degree = extractDegree(text);

  // College guess
  const college = extractCollege(text);

  // Passing / graduation year guess
  const grad_year = extractPassingYear(text);

  // Total years of experience (0 if fresher / student / none found)
  const experience_years = extractExperienceYears(text);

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

  // Clean phone number check (prefer 10–13 digit numbers, avoid years or zip codes)
  let phone = '';
  for (const cand of phoneMatches) {
    const digits = cand.replace(/\D/g, '');
    if (digits.length >= 10 && digits.length <= 13) {
      phone = cand.replace(/\s+/g, ' ').trim();
      break;
    }
  }

  let linkedin_url = linkedinMatch ? linkedinMatch[0].trim() : '';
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
    degree,
    grad_year,
    experience_years,
    tags,
    resume_text: text
  };
}

function extractDegree(text) {
  const rx = /\b((?:B\.?\s*Tech|B\.?\s*E\.?|M\.?\s*Tech|M\.?\s*E\.?|Bachelor(?:\s+of\s+[A-Za-z][A-Za-z& ]{2,42})?|Master(?:\s+of\s+[A-Za-z][A-Za-z& ]{2,42})?|MBA|PGDM|MCA|BCA|B\.?\s*Sc\.?|M\.?\s*Sc\.?|B\.?\s*Com\.?|M\.?\s*Com\.?|BBA|BBM|BMS|B\.?\s*Pharm|M\.?\s*Pharm|Ph\.?\s*D\.?|Polytechnic\s+Diploma|Diploma)(?:\s*(?:in|\(|-)\s*[A-Za-z][A-Za-z &/.-]{1,55}\)?)?)/i;
  const lines = text.split(/\n+/).map(l => l.trim()).filter(Boolean);

  // Prefer Education section lines first
  const eduIdx = lines.findIndex(l => /^(education|academic|qualification)/i.test(l));
  const searchPool = eduIdx >= 0 ? lines.slice(eduIdx, eduIdx + 12) : [];
  const normalize = s => cleanField(
    String(s || '')
      .replace(/\s*[-–—]\s*(?:19|20)\d{2}.*$/, '')
      .replace(/\s*\(([^)]*)$/, ' ($1)'),
    90
  );
  for (const line of searchPool) {
    const m = rx.exec(line);
    if (m) return normalize(m[1]);
  }
  const fallback = rx.exec(text);
  return fallback ? normalize(fallback[1]) : '';
}

function extractCollege(text) {
  const prefixRx = /\b((?:IIT|NIT|IIIT|BITS|IIM|IISc|AIIMS|VIT|SRM|DTU|NSUT|NSIT)\s+[A-Z][A-Za-z0-9 &.,'-]{2,45}|(?:Indian|National)\s+Institute\s+of\s+[A-Za-z &.,'-]{3,50}|School\s+of\s+[A-Za-z &.,'-]{3,50})/i;
  const suffixRx = /([A-Z][A-Za-z0-9 &.,'-]{2,65}\s+(?:University|College|Institute\s+of\s+[A-Za-z &]+|Institute|Polytechnic))/;
  const lines = text.split(/\n+/).map(l => l.trim()).filter(Boolean);
  const eduIdx = lines.findIndex(l => /^(education|academic|qualification)/i.test(l));
  const pool = eduIdx >= 0 ? [...lines.slice(eduIdx, eduIdx + 14), ...lines] : lines;

  for (const line of pool) {
    if (/@|http|linkedin|github/i.test(line)) continue;
    const m = prefixRx.exec(line) || suffixRx.exec(line);
    if (m) {
      let val = m[1].replace(/^.*?[|•·]\s*/, '').replace(/\s*[-–—]\s*(?:19|20)\d{2}.*$/, '').replace(/\s*[|•·,;:-]+$/, '').trim();
      if (val.length >= 4 && !/^(of|the|at|from)$/i.test(val)) {
        return cleanField(val, 95);
      }
    }
  }
  return '';
}

function extractPassingYear(text) {
  const explicit = /(?:passing\s*year|year\s*of\s*passing|grad(?:uation|uating)?\s*(?:year)?|pass\s*out|class\s*of|batch(?:\s*of)?)\s*[:\-]?\s*(?:20\d{2}\s*[-–to]+\s*)?(20(?:0\d|1\d|2\d|3[0-2]))/i.exec(text);
  if (explicit) return explicit[1];

  // Check Education section lines for a year range like 2021-2025 or single year
  const lines = text.split(/\n+/).map(l => l.trim()).filter(Boolean);
  const eduIdx = lines.findIndex(l => /^(education|academic|qualification)/i.test(l));
  if (eduIdx >= 0) {
    const eduBlock = lines.slice(eduIdx, eduIdx + 14).join(' ');
    const rangeMatch = /\b20(?:0\d|1\d|2\d)\s*[-–to]+\s*(20(?:0\d|1\d|2\d|3[0-2]))\b/i.exec(eduBlock);
    if (rangeMatch) return rangeMatch[1];
    const single = /\b(20(?:1\d|2\d|3[0-2]))\b/.exec(eduBlock);
    if (single) return single[1];
  }

  const anyYear = /\b(20(?:2\d|30))\b/.exec(text);
  return anyYear ? anyYear[1] : '';
}

function extractExperienceYears(text) {
  // 1. Explicit numeric total experience statements (highest confidence)
  const explicitPatterns = [
    /(?:total\s*(?:work\s*)?(?:experience|exp\.?)|work\s*experience|overall\s*experience|years?\s*of\s*experience)\s*[:\-]?\s*(\d{1,2}(?:\.\d+)?)\s*\+?\s*(?:years?|yrs?)/i,
    /(\d{1,2}(?:\.\d+)?)\s*\+?\s*(?:years?|yrs?)\s*(?:of\s*)?(?:work\s*|industry\s*|relevant\s*|professional\s*)?(?:experience|exp\.?)/i
  ];
  for (const rx of explicitPatterns) {
    const m = rx.exec(text);
    if (m) {
      const yrs = Number(m[1]);
      if (Number.isFinite(yrs) && yrs >= 0 && yrs <= 40) return round1(yrs);
    }
  }

  // 2. Explicit months-only experience (e.g. "6 months experience")
  const monthsRx = /(?:total\s*experience|experience|exp\.?)?\s*[:\-]?\s*(\d{1,2})\s*\+?\s*months?\s*(?:of\s*)?(?:work\s*|internship\s*|relevant\s*)?(?:experience|exp\.?)/i.exec(text);
  if (monthsRx) {
    const mo = Number(monthsRx[1]);
    if (Number.isFinite(mo) && mo > 0 && mo <= 48) return round1(mo / 12);
  }

  // 3. Explicit fresher indicator
  if (/\b(fresher|0\s*(?:years?|yrs?)|zero\s*experience|no\s*(?:prior\s*)?experience|entry[\s-]*level)\b/i.test(text)) {
    return 0;
  }

  // 4. Estimate from Experience section date ranges (skip Education dates)
  const lines = text.split(/\n+/).map(l => l.trim()).filter(Boolean);
  const expIdx = lines.findIndex(l => /^(work\s*experience|professional\s*experience|employment|experience|career\s*history)\b/i.test(l));
  if (expIdx >= 0) {
    const stopIdx = lines.findIndex((l, i) => i > expIdx && /^(education|academic|skills|technical\s*skills|projects|certifications|achievements|hobbies|languages|declaration)\b/i.test(l));
    const expBlock = lines.slice(expIdx + 1, stopIdx > expIdx ? stopIdx : expIdx + 24).join('\n');
    const nowYear = new Date().getFullYear();
    const nowMonth = new Date().getMonth() + 1;
    const months = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
    const rangeRx = /(?:(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s*)?(19\d{2}|20\d{2})\s*(?:[-–—]|to)\s*(?:(present|current|till\s*date|now)|(?:(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s*)?(19\d{2}|20\d{2}))/gi;
    let totalMonths = 0;
    let match;
    let count = 0;
    while ((match = rangeRx.exec(expBlock)) !== null && count < 8) {
      count++;
      const sMo = match[1] ? (months[match[1].toLowerCase()] || 1) : 1;
      const sYr = Number(match[2]);
      const isPresent = Boolean(match[3]);
      const eMo = isPresent ? nowMonth : (match[4] ? (months[match[4].toLowerCase()] || 12) : 12);
      const eYr = isPresent ? nowYear : Number(match[5]);
      if (sYr >= 1985 && eYr >= sYr && eYr <= nowYear + 1) {
        const diff = (eYr - sYr) * 12 + (eMo - sMo);
        if (diff > 0 && diff <= 240) totalMonths += diff;
      }
    }
    if (totalMonths > 0) return round1(Math.min(40, totalMonths / 12));
  }

  return 0;
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

function cleanField(str, maxLen = 80) {
  return String(str || '')
    .replace(/\s+/g, ' ')
    .replace(/^[\s:;,.\-–—|•]+|[\s:;,.\-–—|•]+$/g, '')
    .slice(0, maxLen)
    .trim();
}

/**
 * Extract the 9 requested Excel export fields for a candidate,
 * combining saved DB fields with live rule-based parsing from resume_text / cover_note.
 * Columns: Name, Education, College Name, Passing Year, Gmail ID,
 *          Total Year of Experience (0 if fresher), Contact No, LinkedIn ID, Role.
 */
export function extractCandidateExportRow(candidate, jobTitle = '') {
  const combinedText = [candidate.resume_text || '', candidate.cover_note || ''].filter(Boolean).join('\n');
  const parsed = combinedText ? parseRawCandidateText(combinedText) : {};

  const name = (candidate.name || parsed.name || '').trim();
  const education = (candidate.degree || parsed.degree || '').trim();
  const college = (candidate.college || parsed.college || '').trim();
  const passingYear = (candidate.grad_year || parsed.grad_year || '').trim();

  // Prefer explicit candidate email; fallback to parsed Gmail / email
  const email = (candidate.email || parsed.email || '').trim();

  // Experience years: use saved numeric value if > 0, else parsed value, else 0 for freshers
  const savedExp = Number(candidate.experience_years);
  const expTextNum = /fresher|student/i.test(String(candidate.experience_level || '')) ? 0 : NaN;
  const parsedExp = Number(parsed.experience_years) || 0;
  let totalExp = 0;
  if (Number.isFinite(savedExp) && savedExp > 0) {
    totalExp = round1(savedExp);
  } else if (parsedExp > 0) {
    totalExp = round1(parsedExp);
  } else if (Number.isFinite(expTextNum)) {
    totalExp = expTextNum;
  }

  const contactNo = (candidate.phone || parsed.phone || '').trim();
  const linkedinId = (candidate.linkedin_url || parsed.linkedin_url || '').trim();
  const role = (jobTitle || candidate.role || '').trim();

  return [
    name,
    education,
    college,
    passingYear ? Number(passingYear) || passingYear : '',
    email,
    totalExp,
    contactNo,
    linkedinId,
    role
  ];
}
