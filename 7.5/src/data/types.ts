/**
 * Content contracts for the portfolio.
 *
 * Every page renders from these shapes, so a case study can't drift from the
 * structure a hiring manager scans for (see docs/hiringManagerRequirements.md).
 * Optional fields are things only the owner can supply (team size, trade-offs,
 * reflections, screenshots, links). Sections with no data are simply not
 * rendered, and `npm run audit` lists what's still missing.
 */

export interface Stat {
  /** The number itself, e.g. "347 / 365". */
  value: string;
  /** What the number means, in plain words. */
  label: string;
}

export interface Artifact {
  /** Path under /public, e.g. "/work/triply/flow.png". */
  src: string;
  alt: string;
  /** Say what the reader should notice. */
  caption: string;
  /** Intrinsic size, to prevent layout shift. */
  width: number;
  height: number;
}

export interface ExternalLink {
  label: string;
  href: string;
}

export interface Decision {
  title: string;
  chose: string;
  over: string;
  because: string;
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  /** Type of work, e.g. "Product strategy and build". */
  kind: string;
  /** One-line outcome shown on the card. */
  tagline: string;
  /** TL;DR: the problem, in one sentence. */
  problem: string;
  /** TL;DR: what the owner did, in one line. */
  role: string;
  /** Team size, e.g. "Solo" or "4-person team". Set only when known. */
  team?: string;
  duration?: string;
  tools: string[];
  /** TL;DR: the outcome, in one sentence. */
  outcome: string;
  /** Short context: who and what, in 1 to 3 sentences. */
  context: string;
  /** Key figures and what each measures. */
  stats: Stat[];
  /** What was done and found. Concrete, past tense. */
  did: string[];
  decisions?: Decision[];
  /** Limitations and follow-up work. */
  reflection?: string[];
  artifacts?: Artifact[];
  links?: ExternalLink[];
}

export interface MoreWork {
  title: string;
  year: string;
  summary: string;
  tools: string[];
  href?: string;
}

export interface Role {
  id: string;
  company: string;
  location: string;
  title: string;
  period: string;
  points: string[];
  /** Slug of a case study that expands on this role. */
  caseStudy?: string;
}

export interface Skill {
  name: string;
  /** Where the skill is evidenced: a case study or a role on the About page. */
  href?: string;
}

export interface SkillGroup {
  label: string;
  skills: Skill[];
}
