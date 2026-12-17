function readAttachment(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

const localMinute = (date: Date) =>
  new Date(+date - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

for (const form of document.querySelectorAll<HTMLFormElement>('form.inquiry')) {
  const endpoint = form.dataset.endpoint;

  const submit = form.querySelector('button')!;
  const status = form.querySelector<HTMLElement>('[role=status]')!;
  const day = form.querySelector<HTMLInputElement>('[name=day]');
  const time = form.querySelector<HTMLInputElement>('[name=time]');
  const upload = form.querySelector<HTMLInputElement>('[type=file]')!;
  const message = form.querySelector('textarea')!;
  if (day) day.min = localMinute(new Date()).slice(0, 10);
  submit.disabled = !endpoint;

  form.addEventListener('input', () => {
    time?.setCustomValidity('');
    message.setCustomValidity('');
    status.textContent = '';
  });
  upload.addEventListener('change', () => {
    const file = upload.files?.[0];
    const invalid = file && (!file.size || file.size > 5_000_000 || !/\.(pdf|png|jpe?g)$/i.test(file.name));
    upload.setCustomValidity(invalid ? 'Choose a non-empty PDF, PNG or JPEG up to 5 MB.' : '');
    upload.reportValidity();
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!endpoint || submit.disabled) return;
    if (message.required && !message.value.trim()) {
      message.setCustomValidity('Please enter a message.');
      message.reportValidity();
      return;
    }
    const data = new FormData(form);
    if (day && time) {
      const local = day.value + 'T' + time.value;
      const start = new Date(local);
      if (!Number.isFinite(+start) || +start <= Date.now() || localMinute(start) !== local) {
        time.setCustomValidity('Choose a valid future time in your time zone.');
        time.reportValidity();
        return;
      }
      data.set('start', start.toISOString());
    }
    const file = upload.files?.[0];
    data.delete('attachment');
    const fields = Object.fromEntries(data);
    submit.disabled = true;
    submit.textContent = 'Submitting…';
    status.textContent = '';
    try {
      const attachment = file ? { name: file.name, content: await readAttachment(file) } : undefined;
      // A text/plain POST avoids an OPTIONS preflight on the Apps Script web app.
      const response = await fetch(endpoint, {
        method: 'POST',
        credentials: 'omit',
        body: JSON.stringify({ ...fields, attachment }),
        signal: AbortSignal.timeout(45000),
      });
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (result.ok === true) {
        form.reset();
        status.textContent = day ? 'Request sent. Please wait for confirmation by email.' : 'Thanks, your message was sent.';
      } else {
        status.textContent = result.error === 'invalid'
          ? 'Check the fields and attachment format, then submit again.'
          : 'Could not send your request. Please try again later.';
      }
    } catch {
      status.textContent = 'Could not confirm delivery. Your entries are still here. Please check your connection.';
    } finally {
      submit.disabled = false;
      submit.textContent = 'Submit';
    }
  });
}
