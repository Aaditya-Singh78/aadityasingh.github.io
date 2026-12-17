import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('./Code.gs', import.meta.url), 'utf8');
const sample = { kind: 'message', sender: 'Alex', email: 'alex@example.org', topic: 'Design & research', message: 'Hello' };

function setup() {
  const outbox = [];
  const props = new Map();
  const post = runInNewContext(source + '\ndoPost', {
    Date: class extends Date {
      constructor(...args) { super(...(args.length ? args : ['2026-12-17T12:00:00Z'])); }
      static now() { return +new this(); }
    },
    ContentService: { MimeType: { JSON: 1 }, createTextOutput: text => ({ setMimeType: () => JSON.parse(text) }) },
    Session: { getEffectiveUser: () => ({ getEmail: () => 'owner@example.org' }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => props.get(k), setProperty: (k,v) => props.set(k,v) }) },
    Utilities: {
      formatDate: date => date.toISOString(),
      base64Decode: str => Buffer.from(str, 'base64'),
      newBlob: (bytes, mime, name) => ({ bytes, mime, name }),
    },
    MailApp: { getRemainingDailyQuota: () => 100, sendEmail: mail => outbox.push(mail) },
  });
  return { outbox, submit: data => post({ postData: { contents: JSON.stringify({ ...sample, ...data }) } }) };
}

test('message with PDF goes only to the deploying account', () => {
  const { outbox, submit } = setup();
  const bytes = Buffer.from('%PDF-1.7');
  assert.ok(submit({ to: 'other@example.org', attachment: {name: 'sample.pdf', content: bytes.toString('base64')} }).ok);
  assert.equal(outbox[0].to, 'owner@example.org');
  assert.equal(outbox[0].replyTo, sample.email);
  assert.deepEqual(outbox[0].attachments[0].bytes, bytes);
});

test('meeting includes a review link with a UTC end time on the next day', () => {
  const { outbox, submit } = setup();
  assert.ok(submit({kind:'meeting', start:'2099-02-10T23:45:00.000Z', duration:'30', message:''}).ok);
  assert.match(outbox[0].body, /20990210T234500Z\/20990211T001500Z/);
  assert.match(outbox[0].body, /Design%20%26%20research/);
});

test('invalid submissions never reach mail', () => {
  const { outbox, submit } = setup();
  for (const bad of [
    { message: ' ' }, { email: 'a@example.org,b@example.org' }, {topic:'hello\nbcc: test'},
    {kind:'meeting', start:'2000-01-01T00:00:00.000Z',duration:'30'},
    {attachment:{name:'test.pdf',content:'YWFh'}}, {attachment:{name:'test.exe',content:'YWFh'}},
    {attachment:{name:'test.png',content:'a'.repeat(6666669)}},
  ]) assert.equal(submit(bad).error, 'invalid');
  assert.equal(outbox.length, 0);
});

test('a mail service failure never reports success', () => {
  const { outbox, submit } = setup();
  outbox.push = () => { throw new Error('Mail unavailable'); };
  assert.equal(submit({}).error, 'delivery');
});

test('repeated submissions are rate limited', () => {
  const { outbox, submit } = setup();
  for (let i = 0; i < 5; i++) assert.ok(submit({}).ok);
  assert.equal(submit({}).error, 'busy');
  assert.equal(outbox.length, 5);
});
