# Enable contact delivery

1. Sign in to the Google account that should receive inquiries and create a standalone project at [Google Apps Script](https://script.google.com/home/projects/create).
2. Replace the contents of Code.gs with [Code.gs](./Code.gs) and save. Choose **Deploy → New deployment → Web app**. Set **Execute as** to **Me** and **Who has access** to **Anyone**. Authorize the script and copy its web app URL ending in `/exec`. If your organisation disallows anonymous access, this web app cannot receive public submissions.
3. In GitHub, open **Settings → Secrets and variables → Actions → Variables**. Add the repository variable `PUBLIC_CONTACT_ENDPOINT` with that URL and rebuild the Pages site. For a local build, put `PUBLIC_CONTACT_ENDPOINT=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec` in `7.5/.env` and restart Astro. This URL is public. Never put an OAuth token or password there.
4. From a signed-out browser, submit one test of each type and verify the inbox, reply address, proposed time and attachment. For later receiver changes edit the existing deployment and select a new version to retain the same URL.

Visitors stay on the portfolio. The receiver sends requests to the deploying account and sets the visitor as the reply address. Only the owner receives the calendar review link. No slot is reserved automatically. The script reads no calendar data. The page disables submissions when the endpoint is missing.

The receiver accepts one PDF, JPEG or PNG up to 5,000,000 bytes and checks the file signature. Treat incoming files as untrusted. The script limits attempts to five per UTC minute and 50 per UTC day across all visitors. It stores counters only. Requests and attachments remain in the recipient's mailbox.

Run `node --test apps-script/contact.test.mjs` from `7.5` for offline receiver tests with stubbed Google services.
