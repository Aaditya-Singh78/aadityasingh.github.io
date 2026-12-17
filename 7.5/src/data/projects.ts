import type { MoreWork, Project } from './types';

// The PRDs describe intended behaviour. Keep proposed features and test results
// distinct from production outcomes when updating these summaries.
export const projects: Project[] = [
  {
    slug: 'triply',
    title: 'Triply: comparing rides beyond the fare',
    year: '2025',
    kind: 'Product strategy',
    tagline: 'I designed a booking flow that lets riders compare fares and check who’s driving before they choose a ride.',
    problem: 'A rider leaving work late may have to switch between apps to compare a local taxi with an Ola or Uber ride. Price alone says little about who will pick them up.',
    role: 'Market analysis, booking requirements and release criteria',
    tools: ['Go', 'PostgreSQL', 'Redis', 'DigiLocker', 'Sarathi', 'VAHAN'],
    outcome: 'A product requirements document covering verification before booking, route changes during a trip and emergency response.',
    context: 'The 2025 market estimates I used put Indian ride-hailing at ₹74,650 crore within a broader taxi market of about ₹2 lakh crore. I mapped 24 providers and compared how CabBazar, Choose.app, Uber and Ola handled booking and safety.',
    stats: [
      { value: '24', label: 'providers in the market map' },
      { value: '4', label: 'booking and emergency scenarios' },
      { value: '3', label: 'government services for document checks' },
      { value: '2', label: 'separate measures for emergency response' },
    ],
    did: [
      'I wrote scenarios for a late-night rider, a driver concerned about theft, a traffic officer managing a flood and a passenger comparing fares.',
      'I specified how to check the driver’s licence through Sarathi, vehicle records through VAHAN and digital documents through DigiLocker. The booking screen would show verification alongside the fare.',
      'I used the HEART framework to track trust, repeat use and booking completion. I also defined conditions for reversing a release, including trips with unverified drivers and routing through restricted zones.',
    ],
    decisions: [
      {
        title: 'Who approves a detour?',
        chose: 'The rider receives an alert when the driver requests a route change and can accept or reject it.',
        over: 'A silent route update would take fewer taps.',
        because: 'On a late-night trip, the passenger needs to know why the route changed. A flood warning can also explain a suggested detour and its effect on the fare.',
      },
      {
        title: 'What counts as a working SOS button?',
        chose: 'Track whether SOS is available and how long a responder takes to acknowledge an alert.',
        over: 'A single uptime figure would be simpler to monitor.',
        because: 'An app can stay online while an emergency call goes unanswered. The two measures show where the response failed.',
      },
    ],
    links: [{ label: 'Triply project overview on GitHub', href: 'https://github.com/Aaditya-Singh78/Triply' }],
  },
  {
    slug: 'osam-dairy',
    title: 'Osam Dairy: finding the bottleneck in pasteurisation',
    year: '2026',
    kind: 'Operations analytics',
    tagline: 'Our team found that milk spent too little time in the holding tube on 347 of 365 days. We traced the problem to inlet flow.',
    problem: 'When milk deliveries peaked at the Patratu plant, a full storage silo put pressure on operators to process milk faster.',
    role: 'Production data analysis and process recommendations',
    team: 'Three-person MBA project at BIT Mesra',
    tools: ['R', 'Excel', 'K-means', 'Linear discriminant analysis', 'XGBoost'],
    outcome: 'We proposed a flow setting for each shift and evaluated doubling storage capacity. The plant had yet to test the changes.',
    context: 'The plant’s holding tube has a capacity of 99.8 litres. At the observed average flow of 250.2 litres per minute, milk passes through in about 24 seconds. The study used a target of 28 to 34 seconds. That gap explained why faster processing could undermine the holding step.',
    stats: [
      { value: '347', label: 'days outside the target range in one year' },
      { value: '−0.609', label: 'process capability index (Cpk) for holding time' },
      { value: '11.9%', label: 'mean absolute percentage error for next-day milk volume' },
      { value: '95.9%', label: 'test accuracy for classifying days by milk volume' },
    ],
    did: [
      'We examined 75 variables across eight stages. After correcting the upper limit for homogenisation pressure, we found no days outside that specification. Holding time remained the clearest constraint.',
      'We grouped days into low, medium and high volumes using K-means. We trained the classifier on the first 80% of days and tested it on the final 20% to reflect how operators would use it.',
      'We paired an evening forecast of the next day’s deliveries with a shift-start classification. The proposed routine gave operators a flow setting before processing began.',
    ],
    decisions: [
      {
        title: 'What could the plant change first?',
        chose: 'We recommended recalibrating the existing pump first.',
        over: 'Adding a second 40,000-litre silo would take capital and time.',
        because: 'The pump directly controls time in the tube. More storage could ease the pressure during peak deliveries, but operators would still need a way to set the flow.',
      },
    ],
    reflection: [
      'The projected improvement comes from the tube volume and flow rate. A full seasonal trial could compare holding times and process capability before and after recalibration.',
      'Some retail return values showed signs of synthetic data, and we lacked verified plant costs. Those gaps limit what we can say about yield loss and financial returns.',
    ],
  },
  {
    slug: 'medens',
    title: 'Medens: from test results to follow-up care',
    year: '2024',
    kind: 'Product requirements',
    tagline: 'I mapped how a rural clinician could share an X-ray with a specialist and keep the result in the patient’s care record.',
    problem: 'In one scenario, the nearest specialist is 200 km from a rural clinic. The clinician needs a way to review an image, ask for help and track what happens next.',
    role: 'Competitive research, clinical workflows and model release criteria',
    tools: ['Flutter', 'Firebase', 'ML Kit'],
    outcome: 'A product requirements document covering diagnostic support, patient records, real-time analytics and outbreak alerts.',
    context: 'I compared four diagnostic products, including Qure.ai and Niramai, with four care platforms, including Practo and Apollo 24/7. I focused on the handoff between receiving a result and deciding who should act on it.',
    stats: [
      { value: '8', label: 'products compared across two markets' },
      { value: '5', label: 'stakeholder groups, from patients to public agencies' },
      { value: '4', label: 'user stories in the requirements document' },
      { value: '7', label: 'criteria for rolling back a release' },
    ],
    did: [
      'I wrote a workflow for a clinician to upload a portable X-ray, review highlighted areas with confidence scores and request a specialist consultation.',
      'I mapped three other journeys covering a patient tracking diabetes, a laboratory reviewing blood smear images and a state health department monitoring outbreaks.',
      'I specified how to evaluate a model update against expert review. The release plan also covers record access, service availability, response times and delivery of outbreak alerts.',
    ],
    decisions: [
      {
        title: 'How could an update hide missed cases?',
        chose: 'Monitor false negatives for each condition alongside overall accuracy.',
        over: 'A single accuracy score would make versions easier to compare.',
        because: 'An average can look stable while a model misses more positive cases for one condition. The requirements call for separate rollback thresholds for those misses.',
      },
      {
        title: 'When does an alert reach a clinician?',
        chose: 'Measure the time from alert creation to acknowledgement by a provider.',
        over: 'Measuring delivery alone would end the clock when the notification arrived.',
        because: 'A delivered alert can sit unread. Acknowledgement makes that delay visible to the team.',
      },
    ],
    links: [{ label: 'Medens project on GitHub', href: 'https://github.com/Aaditya-Singh78/medens' }],
  },
  {
    slug: 'fossology-scheduler',
    links: [{ label: 'Read my Google Summer of Code report', href: 'https://fossology.github.io/gsoc/docs/2024/scheduler/' }],
    title: 'FOSSology: migrating a legacy C scheduler to Go',
    year: '2024',
    kind: 'Open source · Google Summer of Code',
    tagline:
      'I migrated 5,000+ lines of C to Go and redesigned how FOSSology schedules jobs.',
    problem:
      'FOSSology’s scheduler ran on legacy C, and a hard onboarding process was holding back new contributors.',
    role: 'Software developer (Google Summer of Code)',
    duration: 'May to September 2024',
    tools: ['C', 'Go', 'Bash', 'CI/CD'],
    outcome:
      '4 core scheduler modules migrated to Go, a new Multilevel Feedback Queue scheduler validated on 4 use cases, and a 1-step onboarding pipeline.',
    context:
      'FOSSology is an open-source licence compliance toolkit. As a Google Summer of Code developer I ran the requirements analysis for its scheduler and migrated it from C to Go.',
    stats: [
      { value: '5,000+', label: 'lines of legacy C migrated to Go' },
      { value: '4', label: 'core scheduler modules migrated' },
      { value: '4', label: 'scheduling use cases validating the new design' },
      { value: '100+', label: 'contributors mentored' },
    ],
    did: [
      'Ran requirements analysis and migrated 5,000+ lines of legacy C across 4 core scheduler modules to Go.',
      'Designed a Multilevel Feedback Queue (MLFQ) scheduler with independent and dependent queues and PID-controlled rate limiting, validated across 4 scheduling use cases.',
      'Identified hard onboarding as an adoption barrier and shipped a 1-step Bash CI/CD self-provisioning pipeline. Mentored 100+ contributors.',
    ],
  },
];

/** Smaller pieces of work, shown as compact rows below the featured cards. */
export const moreWork: MoreWork[] = [
  {
    title: 'Causal reasoning in product decisions',
    year: '2025',
    summary: 'I reviewed eight products for a talk on how teams can tell whether a decision worked. For example, a payment check might appear to reduce fraud because cautious customers opt in. Would requiring it change the outcome? I proposed testing that question separately in each context and involving a person when the stakes are high.',
    tools: ['Causal inference', 'Counterfactuals', 'Systems design'],
  },
  {
    title: 'FinStream: an ERP concept for SAIL',
    year: '2025',
    summary:
      'Audited 5 accounting information system modules, found 8 critical integration gaps, and designed a modular ERP concept with 4-tier role-based access and an 8-month deployment roadmap.',
    tools: ['ERP design', 'Financial benchmarking', 'AWS S3 Glacier'],
    href: '/about/#sail',
  },
  {
    title: 'EcoMap: CO₂ emissions explorer',
    year: '2022',
    summary:
      'Interactive D3.js visualisation of CO₂ emissions across 195+ countries, with year filters and 2 view modes (total vs. per capita).',
    tools: ['D3.js', 'JavaScript', 'HTML5', 'CSS3'],
  },
];
