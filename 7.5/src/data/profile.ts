/**
 * Single source of truth for who this site is about.
 * Change the positioning here and every page, title and preview card follows.
 */
export const profile = {
  name: 'Aaditya Singh',
  siteUrl: 'https://www.aadityasingh.org',

  /** Descriptive headline, not a claimed job title. */
  headline: 'Aspirant product manager with an engineering background',
  /** 20 words or fewer: what I do, with the proof behind it. */
  valueLine:
    'I use data to find product problems and code to test solutions, from driver verification to open-source infrastructure.',
  /** What the reader should know about hiring me. */
  availability: 'Open to Associate Product Manager and Product Analyst roles',
  /** Rendered after the availability line when set, e.g. "Ranchi, India". */
  location: undefined as string | undefined,
  /** Rendered after the availability line when set, e.g. "from July 2027". */
  availableFrom: undefined as string | undefined,

  pageTitle: 'Aaditya Singh | Product Management & Analytics Portfolio',
  description:
    'Explore Aaditya Singh’s product and analytics work, from driver verification at Triply to dairy production analysis and a Go scheduler for FOSSology.',

  email: 'aadityasingh29.01@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aadi-singh',
  github: 'https://github.com/Aaditya-Singh78',
  resumePath: '/Aaditya-Singh-Resume.pdf',

  /** Short, real credibility signals shown under the hero. */
  credentials: [
    { label: 'MBA, Marketing and Business Analytics', detail: 'BIT Mesra' },
    { label: 'Google Summer of Code 2024', detail: 'FOSSology, in Go' },
    { label: 'B.Tech, Electronics and Communication', detail: 'BIT Mesra' },
  ],
};
