import type { SkillGroup } from './types';

/**
 * Grouped by capability, with no self-ratings (bars, percentages, stars).
 * A skill with an `href` links to the work that proves it. Skills without one
 * are real but don't have a page yet, which is a nudge to add evidence.
 */
const triply = '/work/triply/';
const osam = '/work/osam-dairy/';
const medens = '/work/medens/';
const fossology = '/work/fossology-scheduler/';

export const skillGroups: SkillGroup[] = [
  {
    label: 'Product',
    skills: [
      { name: 'PRDs', href: medens },
      { name: 'Market sizing', href: triply },
      { name: 'Competitive analysis', href: medens },
      { name: 'HEART metrics', href: triply },
      { name: 'User research', href: triply },
      { name: 'Roadmapping', href: '/about/#sail' },
      { name: 'Prioritisation' },
      { name: 'Agile / Scrum' },
      { name: 'Jira' },
      { name: 'Figma' },
    ],
  },
  {
    label: 'Data and analytics',
    skills: [
      { name: 'R', href: osam },
      { name: 'Excel (VBA, pivots)', href: osam },
      { name: 'Process capability (Cpk)', href: osam },
      { name: 'K-Means, LDA', href: osam },
      { name: 'Power BI', href: '/about/#jspl' },
      { name: 'Tableau', href: '/about/#jspl' },
      { name: 'SQL' },
      { name: 'Python (Pandas, scikit-learn)' },
      { name: 'Regression, ANOVA' },
    ],
  },
  {
    label: 'Engineering',
    skills: [
      { name: 'Go', href: fossology },
      { name: 'PostgreSQL, Redis', href: triply },
      { name: 'Flutter, Firebase', href: medens },
      { name: 'Docker, CI/CD, Bash', href: fossology },
      { name: 'Python / Django', href: '/about/#codeheat' },
      { name: 'Java', href: '/about/#mecon' },
      { name: 'AWS', href: '/about/#sail' },
      { name: 'JavaScript, D3.js', href: '/#more-work' },
    ],
  },
  {
    label: 'Growth',
    skills: [
      { name: 'Funnel analysis', href: '/about/#corizo' },
      { name: 'Email marketing', href: '/about/#corizo' },
      { name: 'Cold outreach', href: '/about/#corizo' },
    ],
  },
];
