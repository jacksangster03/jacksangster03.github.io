// Contact form configuration: the one place to connect, replace or switch off the form.
// See site/README.md, "Contact form", for setup and testing.
//
// accessKey is the PUBLIC Web3Forms form access key, read at build time from PUBLIC_WEB3FORMS_ACCESS_KEY:
// locally from site/.env.local (ignored by Git), in GitHub Actions from the repository secret of the same name (masked in the run logs).
// Web3Forms designs the key for frontend code, so the built page contains it; it can only submit to the form
// owner's inbox and holds no account credentials. Without it the form stays visible but tells visitors to email
// instead; it never reports a false success. Set enabled to false to remove the form from the footer.

export const contactForm = {
  enabled: true,
  accessKey: (import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY ?? '').trim(),
  endpoint: 'https://api.web3forms.com/submit',
  /** Fixed subject for both languages, so one Gmail filter catches every enquiry; the language is sent as a field. */
  subject: 'New portfolio enquiry',
  fromName: 'Jack Sangster portfolio',
  limits: { name: 100, email: 254, message: 5000 },
  /** Submissions sooner than this after page load are treated as automated. */
  minMsAfterLoad: 2000,
  timeoutMs: 15000,
};
