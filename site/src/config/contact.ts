// Contact form configuration: the one place to connect, replace or switch off the form.
// See site/README.md, "Contact form", for setup and testing.
//
// accessKey is the PUBLIC Web3Forms form access key. Web3Forms designs it to sit in frontend code, so it is
// visible in the page source; it can only submit to the form owner's inbox and holds no account credentials.
// Leave it empty and the form stays visible but tells visitors to email instead; it never reports a false success.
// Set enabled to false to remove the form and return the footer to its contact details only.

export const contactForm = {
  enabled: true,
  accessKey: '',
  endpoint: 'https://api.web3forms.com/submit',
  /** Fixed subject for both languages, so one Gmail filter catches every enquiry; the language is sent as a field. */
  subject: 'New portfolio enquiry',
  fromName: 'Jack Sangster portfolio',
  limits: { name: 100, email: 254, message: 5000 },
  /** Submissions sooner than this after page load are treated as automated. */
  minMsAfterLoad: 2000,
  timeoutMs: 15000,
};
