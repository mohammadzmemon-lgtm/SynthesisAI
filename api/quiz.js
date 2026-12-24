// Vercel serverless function: receives the /apply quiz and puts the lead in GoHighLevel.
// Needs two env vars in Vercel (Project > Settings > Environment Variables):
//   GHL_PRIVATE_TOKEN  (Synthesis sub-account Private Integration Token)
//   GHL_LOCATION_ID    (Synthesis sub-account Location ID)
// Upsert dedupes on email/phone, so a person who retakes the quiz updates the same contact.

const API = 'https://services.leadconnectorhq.com';
const VERSION = '2021-07-28';

const clean = (v, max = 200) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
const slug = (v) => clean(v, 40).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function buildContact(b, locationId) {
  const qualified = b.qualified === true;
  const tags = ['src-ads', 'src-quiz', qualified ? 'quiz-qualified' : 'quiz-not-qualified'];
  if (b.trade) tags.push('trade-' + slug(b.trade));
  if (b.dq) tags.push('quiz-dq-' + slug(b.dq));
  if (b.sms_consent === true) tags.push('sms-opt-in');
  const contact = {
    locationId,
    firstName: clean(b.first_name, 60),
    lastName: clean(b.last_name, 60),
    email: clean(b.email, 120).toLowerCase(),
    phone: clean(b.phone, 30),
    companyName: clean(b.company, 120),
    website: clean(b.website, 200),
    source: 'Meta ads quiz',
    tags,
  };
  for (const k of Object.keys(contact)) if (contact[k] === '') delete contact[k]; // GHL rejects empty strings on some fields
  if (b.utm_campaign || b.utm_content) contact.source += ` (${clean(b.utm_campaign, 60)} / ${clean(b.utm_content, 60)})`;
  return contact;
}

export function buildNote(b) {
  const lines = [
    '[Synthesis quiz]',
    `Result: ${b.qualified === true ? 'QUALIFIED, sent to calendar' : 'not qualified (' + clean(b.dq, 40) + ')'}`,
    `Trade: ${clean(b.trade)}`,
    `Room for more jobs: ${clean(b.capacity)}`,
    `Where jobs come from now: ${clean(b.source)}`,
    `How fast a new lead hears back: ${clean(b.speed)}`,
    `Can put $1,500+/mo into marketing: ${clean(b.budget)}`,
    `Yearly revenue: ${clean(b.revenue)}`,
    `SMS consent: ${b.sms_consent === true ? 'yes (checked box on quiz)' : 'no'}`,
  ];
  const utm = ['utm_source', 'utm_campaign', 'utm_content'].map((k) => b[k] && `${k}=${clean(b[k], 80)}`).filter(Boolean);
  if (utm.length) lines.push('Ad: ' + utm.join(' '));
  return lines.join('\n');
}

async function ghl(path, token, body) {
  const r = await fetch(API + path, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, Version: VERSION, Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`GHL ${path} ${r.status}`);
  return text ? JSON.parse(text) : {};
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  if (b.company_fax) return res.status(200).json({ ok: true }); // honeypot: bots fill hidden fields
  if (!b.email && !b.phone) return res.status(400).json({ ok: false, error: 'email or phone required' });

  const token = process.env.GHL_PRIVATE_TOKEN, loc = process.env.GHL_LOCATION_ID;
  if (!token || !loc) {
    console.error('quiz: GHL env vars missing, lead not saved');
    return res.status(200).json({ ok: false, error: 'not configured' });
  }
  try {
    const up = await ghl('/contacts/upsert', token, buildContact(b, loc));
    const id = up?.contact?.id;
    if (id) await ghl(`/contacts/${id}/notes`, token, { body: buildNote(b) });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('quiz:', e.message); // never log the token or the lead's details
    return res.status(200).json({ ok: false });
  }
}
