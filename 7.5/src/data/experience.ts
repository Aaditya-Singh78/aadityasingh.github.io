import type { Role } from './types';

/**
 * Reverse-chronological. Facts come from the resume.
 *
 * Corrections made while moving the resume onto the site:
 *   - Innovartan and Corizo carry identical bullets in the resume PDF. The
 *     bullets are shown under Corizo only (they describe inside sales and
 *     enrolment revenue). TODO(owner): write Innovartan's own bullets, and fix
 *     the resume PDF so the two roles stop reading as a copy-paste.
 *   - "Operation Manageer" -> "Operation Manager", "Inside Sales Representatives"
 *     -> "Inside Sales Representative".
 *   - JSPL: the resume has a "[X] HMI network nodes" placeholder. The count is
 *     dropped here. TODO(owner): add the real number.
 *   - Mecon: the resume labels this "Software Developer (Open-Source)" but the
 *     work is a Java/Oracle asset system. The "(Open-Source)" label is dropped.
 */
export const experience: Role[] = [
  {
    id: 'innovartan',
    company: 'Innovartan (ClassView.ai)',
    location: 'Noida, Uttar Pradesh',
    title: 'Operation Manager',
    period: 'October 2026 – Present',
    points: [],
  },
  {
    id: 'corizo',
    company: 'Corizo Edutech Pvt. Ltd.',
    location: 'Bangalore, Karnataka',
    title: 'Inside Sales Representative',
    period: 'May 2026 – September 2026',
    points: [
      'Owned the pan-India student acquisition funnel: 2,600+ personalised mail-merge emails and 80 lead calls a day, generating 2,000+ leads through audience segmentation and funnel analysis.',
      'Achieved a 1.46% lead-to-paid conversion rate, delivering Rs.2,00,000 in enrolment revenue (Rs.100 revenue per lead) through segment-level targeting and lead prioritisation.',
      'Analysed conversion across lead sources to prioritise high-intent segments, and built a lead-engagement playbook that onboarded 30+ students into up-skilling programmes.',
    ],
  },
  {
    id: 'sail',
    company: 'Steel Authority of India Limited (RDCIS)',
    location: 'Ranchi, Jharkhand',
    title: 'Vocational Trainee, Finance and Accounts',
    period: 'June 2025 – July 2025',
    points: [
      'Audited 5 Accounting Information System modules and found 8 critical integration gaps. Benchmarked SAIL against Tata Steel and JSW Steel on 14 financial ratios (FY20–FY25).',
      'Designed FinStream, a modular ERP concept with 3 core modules, 4-tier role-based access and bank API integration to automate NEFT/RTGS payments.',
      'Defined 8 KPIs and an 8-month deployment roadmap, with a hybrid on-premise/AWS S3 Glacier backup costed at Rs.5.11 lakh a year.',
    ],
  },
  {
    id: 'fossology',
    company: 'Google Summer of Code, FOSSology',
    location: 'Ranchi, Jharkhand',
    title: 'Software Developer (Open-Source)',
    period: 'May 2024 – September 2024',
    points: [
      'Migrated 5,000+ lines of legacy C across 4 core scheduler modules to Go, and designed a Multilevel Feedback Queue scheduler with PID-controlled rate limiting.',
      'Shipped a 1-step Bash CI/CD self-provisioning pipeline to fix hard onboarding. Mentored 100+ contributors.',
    ],
    caseStudy: 'fossology-scheduler',
  },
  {
    id: 'codeheat',
    company: 'Codeheat, FOSSASIA',
    location: 'Ranchi, Jharkhand',
    title: 'Software Developer (Open-Source)',
    period: 'January 2024 – March 2024',
    points: [
      'Built the Badge Generation model with foreign-key links to event and attendee schemas in Python/Django, removing manual badge work for multi-event organisers.',
      'Built the exhibitor lifecycle end to end (models, CRUD forms, validation) across 3 linked models, with unit and integration tests in pytest.',
      'Built the Mailing List model and subscription tracking with automated SMTP dispatch and REST APIs, enabling engagement analytics for event campaigns.',
    ],
  },
  {
    id: 'jspl',
    company: 'Jindal Steel and Power Limited',
    location: 'Angul, Odisha',
    title: 'Graduate Engineer Trainee',
    period: 'July 2023 – January 2024',
    points: [
      'Commissioned electrical systems for a $600M, 5 MTPA Hot Strip Mill with 3 OEM partners (TMEIC, Siemens, CISDI).',
      'Managed HMI network nodes for process control, maintaining safety compliance and limiting unplanned downtime.',
      'Built executive dashboards in Tableau and Power BI on sales and order data across product grades to support operational decisions.',
    ],
  },
  {
    id: 'mecon',
    company: 'Mecon Limited',
    location: 'Ranchi, Jharkhand',
    title: 'Software Developer',
    period: 'May 2022 – June 2022',
    points: [
      'Built an asset management application in Java, Swing and JDBC, cutting manual tracking by 20% across 1,000+ asset entries.',
      'Configured an Oracle server within a 1 GB constraint to improve storage efficiency and query response.',
    ],
  },
  {
    id: 'openforce',
    company: 'Openforce, Codeflow',
    location: 'Ranchi, Jharkhand',
    title: 'Open-Source Mentee',
    period: 'March 2022',
    points: [
      'Resolved issues across open-source repositories under mentorship, improving issue tracking and contributor documentation.',
    ],
  },
  {
    id: 'walkover',
    company: 'Walkover',
    location: 'Ranchi, Jharkhand',
    title: 'Web Development Trainee',
    period: 'December 2021 – March 2022',
    points: [
      'Co-built “Build Docs” in a 4-person team over 4 months, streamlining developer onboarding and workflows.',
      'Completed a 4-month programme covering 5 core technologies (Git, HTML, CSS, Web Services, Cloud Computing).',
    ],
  },
];

export const education = [
  {
    degree: 'MBA, Marketing and Business Analytics',
    school: 'Birla Institute of Technology, Mesra',
    location: 'Ranchi, Jharkhand',
    period: 'August 2024 – Present',
    grade: 'CGPA 7.37',
  },
  {
    degree: 'B.Tech, Electronics and Communication Engineering',
    school: 'Birla Institute of Technology, Mesra',
    location: 'Ranchi, Jharkhand',
    period: 'June 2019 – May 2023',
    grade: 'CGPA 7.83',
  },
];

export const certifications = [
  { name: 'Become a Product Manager', detail: '13 hours: discovery, roadmapping, prioritisation, stakeholder management, go-to-market' },
  { name: 'DevOps on AWS Specialization', detail: 'Automation, CI/CD and cloud practices' },
  { name: 'Deep Learning A-Z 2026', detail: 'Neural networks, CNNs and RNNs, supervised and unsupervised learning' },
  { name: 'Figma for Developers', detail: 'Prototyping, components, auto-layout and design-to-code handoff' },
  { name: 'Microsoft Excel from Beginner to Advanced', detail: 'Pivot tables, VBA and dashboards' },
  { name: 'Crash Course: Electronics and PCB Design', detail: 'Electronics fundamentals and PCB design for hardware prototyping' },
];

export const leadership = [
  'Mentored 100+ developers through Google Summer of Code, OpenForce and CodeFlow.',
  'Recognised for UNICEF Child Voices programmes and Pollution Control Board environmental campaigns.',
  'Writes PixelPages, a newsletter on Industry 4.0, compliance systems and data infrastructure (1,400+ impressions on its launch post).',
];
