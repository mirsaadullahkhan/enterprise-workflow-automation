// Recreated, offline portfolio example. Not original production source.
export const fieldMap = Object.freeze({
  company: 'demo_company', contactName: 'demo_contact', contactEmail: 'demo_email',
  phone: 'demo_phone', address: 'demo_address', amount: 'demo_amount',
  activityCode: 'demo_activity', groupEmail: 'demo_group_email',
  level: 'demo_level', group: 'demo_group'
});

function textValue(value) {
  if (value && typeof value === 'object') value = value.value;
  return typeof value === 'string' || typeof value === 'number' ? String(value).trim() : '';
}

export function mapIssue(issue) {
  if (!issue || !/^[A-Z0-9-]{1,60}$/.test(issue.key ?? '')) throw new Error('Invalid request key');
  const data = {};
  for (const [name, key] of Object.entries(fieldMap)) {
    data[name] = textValue(issue.fields?.[key]);
    if (!data[name]) throw new Error(`Missing required field: ${name}`);
  }
  for (const name of ['contactEmail', 'groupEmail']) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data[name])) throw new Error(`Invalid email: ${name}`);
  }
  // Validate decimal syntax and normalize with integer arithmetic; avoid floating point currency math.
  if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(data.amount)) throw new Error('Invalid amount');
  const [whole, decimal = ''] = data.amount.split('.');
  const cents = BigInt(whole) * 100n + BigInt(decimal.padEnd(2, '0'));
  if (cents <= 0n) throw new Error('Invalid amount');
  data.amount = `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;
  return { requestId: issue.key, template_id: 'DEMO_TEMPLATE', data };
}

// A tiny, single-page PDF renderer for fictional ASCII text, with proper cross-reference offsets.
// It demonstrates the data flow only; no production template or external API is used.
function pdfText(value) {
  return String(value).replace(/[^\x20-\x7e]/g, '?').replace(/[\\()]/g, '\\$&');
}
export function renderDemoPdf(payload) {
  const { data, requestId } = payload;
  const lines = ['SPONSORSHIP DOCUMENT - DEMONSTRATION', 'Unofficial fictional sample - not a financial requisition', '',
    `Request: ${requestId}`, `Sponsor: ${data.company}`, `Contact: ${data.contactName}`,
    `Email: ${data.contactEmail}`, `Phone: ${data.phone}`, `Address: ${data.address}`,
    `Amount: CAD ${data.amount}`, `Activity: ${data.activityCode}`, `Group: ${data.group}`,
    `Group email: ${data.groupEmail}`, `Sponsorship level: ${data.level}`, '',
    'Prepared for demonstration only. No authorization or payment is implied.'];
  const stream = 'BT /F1 11 Tf 50 745 Td 20 TL\n' + lines.map((l,i) => `${i ? 'T* ' : ''}(${pdfText(l.slice(0,85))}) Tj`).join('\n') + '\nET\n';
  const objects = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}endstream`];
  let pdf = '%PDF-1.4\n'; const offsets = [0];
  objects.forEach((obj,i) => { offsets.push(Buffer.byteLength(pdf)); pdf += `${i+1} 0 obj\n${obj}\nendobj\n`; });
  const xref = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${offsets.length}\n0000000000 65535 f \n` + offsets.slice(1).map(o => `${String(o).padStart(10,'0')} 00000 n \n`).join('');
  pdf += `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(pdf, 'ascii');
}
