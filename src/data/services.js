/**
 * Capabilities and the delivery process.
 */

export const services = [
  {
    id: 'web',
    title: 'Web products',
    pitch: 'Websites, dashboards, and the services behind them.',
    body:
      'React interfaces on top of APIs and databases that hold up in production.',
    bullets: [
      'React and TypeScript product interfaces',
      'APIs and data models: Node, Django, Postgres',
      'Design systems and accessible components',
      'Performance, analytics, and deployment',
    ],
  },
  {
    id: 'blockchain',
    title: 'Blockchain',
    pitch: 'Smart contracts and the products built around them.',
    body:
      'Small on-chain surfaces, tested and reviewed, with readable dashboards off-chain.',
    bullets: [
      'Solidity contracts, tested with Foundry',
      'Token standards, custody, and access control',
      'Contract review with severity-ranked findings',
      'On-chain indexing and read-only dashboards',
    ],
  },
  {
    id: 'voice',
    title: 'Voice agents',
    pitch: 'Phone agents that handle real calls and know when to hand off.',
    body:
      'Telephony, realtime audio, tool calls, and the evaluation loop behind a working agent.',
    bullets: [
      'Conversation design and prompt systems',
      'Telephony with Twilio and LiveKit',
      'Tool calling: calendars, CRMs, payments',
      'Call analytics, transcripts, and QA',
    ],
  },
]

export const process = [
  {
    step: '1',
    title: 'Discover',
    timing: 'Week 1',
    description:
      'I map the real workflow, the constraints, and what success has to look like. You get a written scope and the questions nobody asked yet.',
    deliverable: 'Scope and architecture note',
  },
  {
    step: '2',
    title: 'Design',
    timing: 'Weeks 2–3',
    description:
      'Screens and system decisions in the same pass. We test the risky paths early, not the pretty screenshots.',
    deliverable: 'Interactive prototype',
  },
  {
    step: '3',
    title: 'Build',
    timing: 'Weeks 4–8',
    description:
      'Small, reviewable increments behind a preview link. Tests where they pay for themselves, and a demo every week.',
    deliverable: 'Staging build and weekly demos',
  },
  {
    step: '4',
    title: 'Ship',
    timing: 'Week 9 onward',
    description:
      'Launch, hand over, and stay close. Documentation your team can use without me, plus a 30-day window for fixes.',
    deliverable: 'Production and handover',
  },
]

export const contact = {
  title: 'Tell me what you’re building',
  intro:
    'Share the problem, the deadline, and what you have already tried. I reply within one business day.',
  projectTypes: [
    'Web application',
    'Blockchain / smart contracts',
    'AI voice agent',
    'Something else',
  ],
  /**
   * Paste a Formspree endpoint here (https://formspree.io/f/xxxxxxx) and the
   * form will POST to it. Left empty, the form validates and shows the success
   * state locally. EmailJS works the same way — see README.
   */
  endpoint: '',
}