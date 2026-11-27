/**
 * Capabilities and the delivery process. `icon` maps to a lucide icon in
 * components/Services.jsx — edit both together if you change it.
 */

export const services = [
  {
    id: 'web',
    index: '01',
    icon: 'web',
    title: 'Web Development',
    pitch:
      'Product surfaces that feel fast, read clearly, and hold up when the feature list doubles.',
    body:
      'I build the interface and the service behind it, so there is one person accountable for how it behaves under real data and real latency.',
    bullets: [
      'React and TypeScript product interfaces',
      'APIs and data models — Node, Django, Postgres',
      'Design systems and accessible components',
      'Performance, analytics and deployment',
    ],
  },
  {
    id: 'blockchain',
    index: '02',
    icon: 'blockchain',
    title: 'Blockchain',
    pitch:
      'Contracts and the tooling around them, built for the people who have to trust the result.',
    body:
      'From a token-gated product to a treasury dashboard, I keep the on-chain surface small and the off-chain parts legible.',
    bullets: [
      'Solidity contracts, tested with Foundry',
      'Token standards, custody and access control',
      'Contract review with severity-ranked findings',
      'On-chain indexing and read-only dashboards',
    ],
  },
  {
    id: 'voice',
    index: '03',
    icon: 'voice',
    title: 'Voice Agents',
    pitch:
      'Conversations that handle the boring call properly — and hand off the moment they shouldn’t.',
    body:
      'Telephony, realtime inference, tool calls and the evaluation loop. The hard part is not the demo; it is the call at 2am with a real customer.',
    bullets: [
      'Conversation design and prompt systems',
      'Telephony with Twilio and LiveKit',
      'Tool calling: calendars, CRMs, payments',
      'Call analytics, transcripts and QA',
    ],
  },
]

export const process = [
  {
    step: '01',
    title: 'Discover',
    timing: 'Week 1',
    description:
      'I map the real workflow, the constraints, and what success has to look like. You get a written scope, a timeline, and the questions nobody asked yet.',
    deliverable: 'Scope & architecture note',
  },
  {
    step: '02',
    title: 'Design',
    timing: 'Weeks 2–3',
    description:
      'Screens and system decisions in the same pass. We test the risky paths early — the ugly edge cases, not the pretty screenshots.',
    deliverable: 'Interactive prototype',
  },
  {
    step: '03',
    title: 'Build',
    timing: 'Weeks 4–8',
    description:
      'Small, reviewable increments behind a preview link. Tests where they pay for themselves, and a demo every week. No surprise invoices.',
    deliverable: 'Staging build & weekly demos',
  },
  {
    step: '04',
    title: 'Ship',
    timing: 'Week 9 onward',
    description:
      'Launch, hand over, and stay close. Documentation your team can use without me, plus a 30-day window for fixes and tuning.',
    deliverable: 'Production & handover',
  },
]

export const contact = {
  headline: ['Start with', { text: 'a conversation.', italic: true }],
  intro:
    'Tell me about the problem, the deadline, and what you have already tried. I reply within one business day.',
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