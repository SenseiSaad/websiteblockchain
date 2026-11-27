/**
 * Profile, navigation, stats and the voice-demo script.
 * Everything user-facing in this file is safe to edit.
 *
 * Required placeholders: [YOUR NAME], [YOUR EMAIL], [GITHUB URL], [LINKEDIN URL].
 */

export const profile = {
  name: '[YOUR NAME]',
  location: '[CITY, COUNTRY]',
  email: '[YOUR EMAIL]',
  availability: 'Available for new projects',
  availabilityNote: 'Two slots open — Q1 2027',

  // The headline renders one line at a time, word by word.
  headline: [
    [{ text: 'Software' }, { text: 'that' }],
    [{ text: 'ships,' }, { text: 'settles,', italic: true }],
    [{ text: 'and' }, { text: 'speaks.' }],
  ],

  intro:
    'I design and build web products, on-chain systems and AI voice agents — from the first sketch to the production release. One engineer, the whole path.',

  kicker: 'Web · Blockchain · Voice',
  practiceLine: 'Independent engineer — strategy, design and delivery.',

  socials: {
    github: '[GITHUB URL]',
    linkedin: '[LINKEDIN URL]',
  },

  // Drop a portrait in public/ and set the path, e.g. '/portrait.jpg'.
  photo: null,

  bio: [
    'I’m an independent engineer working at the seam between product and infrastructure. For the last eight years that has meant React interfaces, Node and Django services, Solidity contracts, and — more recently — the audio stack behind voice agents that people actually tolerate talking to.',
    'I work best with small teams who have a clear problem and a short wishlist. Every engagement starts with a paid discovery so we both know exactly what we’re building before anyone writes code.',
  ],

  facts: [
    { label: 'Based in', value: '[CITY, COUNTRY]' },
    { label: 'Focus', value: 'Web, chain, voice' },
    { label: 'Working style', value: 'Remote, small teams' },
    { label: 'Currently', value: 'Voice agents for service businesses' },
  ],
}

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export const stats = [
  { value: 42, suffix: '+', label: 'Products shipped' },
  { value: 8, suffix: '', label: 'Years building' },
  { value: 26, suffix: '', label: 'Clients & partners' },
  { value: 14, suffix: '', label: 'Contracts reviewed' },
]

export const techStack = [
  'React',
  'TypeScript',
  'Node.js',
  'Django',
  'Python',
  'Solidity',
  'Ethereum',
  'Web3.js',
  'Foundry',
  'PostgreSQL',
  'AWS',
  'Docker',
  'LLM APIs',
  'Twilio',
  'LiveKit',
  'Redis',
]

export const voiceDemo = {
  business: 'Northwind Freight',
  caller: 'Daniel Reyes',
  phone: '+1 (415) 555-0138',
  duration: '0:47',
  lines: [
    {
      speaker: 'agent',
      text: 'Thanks for calling Northwind Freight. How can I help today?',
    },
    {
      speaker: 'caller',
      text: 'I need to move my Thursday delivery to Friday.',
    },
    {
      speaker: 'agent',
      text: 'I can do that. Your crate would ship Friday between nine and eleven. Does that work?',
    },
    {
      speaker: 'caller',
      text: 'Yes, that’s perfect.',
    },
    {
      speaker: 'agent',
      text: 'Done. You’ll get a confirmation by text in about a minute.',
    },
  ],
}

/** Section headings and supporting copy — edit here, not in the components. */
export const sections = {
  work: {
    index: '01',
    eyebrow: 'Selected work',
    title: 'Work, in production.',
    description:
      'Eight projects across web, on-chain systems and voice. Each case study covers the problem, the decisions, and what changed after launch.',
  },
  services: {
    index: '02',
    eyebrow: 'Capabilities',
    title: 'Three disciplines, one delivery.',
    description:
      'Most projects need two of these, and the third is usually the reason they started. I cover the whole path from interface to infrastructure to the call itself.',
  },
  voice: {
    index: '03',
    eyebrow: 'Voice agents — sample call',
    title: 'A call, handled.',
    description:
      'A scripted front-end demo of an inbound receptionist: it listens, answers, checks a calendar, and confirms the change. No audio leaves the browser.',
    cta: 'Discuss a voice agent',
  },
  process: {
    index: '04',
    eyebrow: 'Process',
    title: 'A short, predictable path.',
    description:
      'Four stages, weekly demos, no black boxes. You always know what is being built, what it costs, and what happens next.',
  },
  stats: { label: 'By the numbers' },
  about: {
    index: '05',
    eyebrow: 'About',
    title: 'Less theatre, more finished work.',
  },
  contact: { index: '06', eyebrow: 'Contact' },
  footer: { note: 'Designed & built by hand — no template' },
}