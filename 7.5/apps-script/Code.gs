// Deploy this standalone Google Apps Script web app as the site owner.
// Visitors cannot select a recipient or create calendar events.
function doPost(event) {
  let mail;
  try {
    const raw = event.postData.contents;
    if (raw.length > 6750000) throw new Error();
    mail = createMail(JSON.parse(raw));
  } catch {
    return respond({ ok: false, error: 'invalid' });
  }

  try {
    const recipient = Session.getEffectiveUser().getEmail();
    if (!recipient || !reserveDelivery()) return respond({ ok: false, error: 'busy' });
    MailApp.sendEmail({ ...mail, to: recipient });
    return respond({ ok: true });
  } catch {
    return respond({ ok: false, error: 'delivery' });
  }
}

function respond(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

// Bound public use of the owner's mail quota. Store counts only.
function reserveDelivery() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(3000)) return false;
  try {
    const props = PropertiesService.getScriptProperties();
    const now = new Date().toISOString();
    const current = JSON.parse(props.getProperty('contactQuota') || '{}');
    const day = now.slice(0, 10);
    const minute = now.slice(0, 16);
    const daily = current.day === day ? current.daily : 0;
    const recent = current.minute === minute ? current.recent : 0;
    if (daily >= 50 || recent >= 5 || MailApp.getRemainingDailyQuota() < 1) return false;
    props.setProperty('contactQuota', JSON.stringify({ day, minute, daily: daily + 1, recent: recent + 1 }));
    return true;
  } finally {
    lock.releaseLock();
  }
}

function createMail(data) {
  function line(value, max) {
    if (typeof value !== 'string' || !value.trim() || value.length > max || /[\x00-\x1f\x7f]/.test(value)) throw new Error();
    return value.trim();
  }

  const meeting = data.kind === 'meeting';
  if (!meeting && data.kind !== 'message') throw new Error();
  const sender = line(data.sender, 80);
  const topic = line(data.topic, 100);
  const replyTo = line(data.email, 254);
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(replyTo)) throw new Error();
  if (typeof data.message !== 'string' || data.message.length > 3000 || (!meeting && !data.message.trim())) throw new Error();

  const lines = ['From: ' + sender + ' <' + replyTo + '>', 'Subject: ' + topic];
  if (meeting) {
    const start = new Date(data.start);
    if (!Number.isFinite(+start) || start.toISOString() !== data.start || +start <= Date.now()
        || !['15', '30', '45', '60'].includes(data.duration)) throw new Error();
    const end = new Date(+start + Number(data.duration) * 60000);
    const stamp = date => date.toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    const url = 'https://calendar.google.com/calendar/render?action=TEMPLATE&dates='
      + stamp(start) + '/' + stamp(end) + '&text=' + encodeURIComponent(topic) + '&add=' + encodeURIComponent(replyTo);
    lines.push('Requested start: ' + Utilities.formatDate(start, 'Asia/Kolkata', 'dd MMM yyyy, HH:mm')
      + ' IST (' + start.toUTCString() + ')', 'Duration: ' + data.duration + ' minutes',
      '', 'Review the proposed meeting in Google Calendar:', url);
  }
  lines.push('', data.message.trim());
  const mail = {
    replyTo,
    subject: (meeting ? '[Meeting request] ' : '[Portfolio] ') + topic,
    body: lines.join('\n'),
  };
  if (data.attachment != null) mail.attachments = [makeAttachment(data.attachment)];
  return mail;
}

function makeAttachment(file) {
  const name = lineName(file.name);
  const ext = name.split('.').pop().toLowerCase();
  const formats = {
    pdf: ['application/pdf', [37, 80, 68, 70, 45]],
    png: ['image/png', [137, 80, 78, 71, 13, 10, 26, 10]],
    jpg: ['image/jpeg', [255, 216, 255]],
    jpeg: ['image/jpeg', [255, 216, 255]],
  };
  if (!Object.prototype.hasOwnProperty.call(formats, ext) || typeof file.content !== 'string'
      || !file.content.length || file.content.length > 6666668) throw new Error();
  const bytes = Utilities.base64Decode(file.content);
  const [mime, signature] = formats[ext];
  if (bytes.length > 5000000 || bytes.length < signature.length
      || !signature.every((byte, i) => (bytes[i] & 255) === byte)) throw new Error();
  return Utilities.newBlob(bytes, mime, name);
}

function lineName(name) {
  if (typeof name !== 'string' || !/\.(pdf|png|jpe?g)$/i.test(name)) throw new Error();
  return name.slice(-120).replace(/[^a-zA-Z0-9 _.-]/g, '_');
}
