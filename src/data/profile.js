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

  headline: ['Software that', 'ships, settles,', 'and speaks'],

  intro:
    'Independent engineer building web products, on-chain systems, and AI voice agents — from first sketch to production.',

  socials: {
    github: '[GITHUB URL]',
    linkedin: '[LINKEDIN URL]',
  },

  // Drop a portrait in public/ and set the path, e.g. '/portrait.jpg'.
  photo: null,

  bio: [
    'I’m an independent engineer working between product and infrastructure. For the past eight years that has meant React interfaces, Node and Django services, Solidity contracts, and more recently the audio stack behind AI voice agents.',
    'I work best with small teams that have a clear problem and a short wishlist. Every engagement starts with a paid discovery, so we both know exactly what we’re building before anyone writes code.',
  ],

  facts: [
    { label: 'Based in', value: '[CITY, COUNTRY]' },
    { label: 'Focus', value: 'Web, blockchain, voice' },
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
  { value: 26, suffix: '', label: 'Clients and partners' },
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
    title: 'Selected work',
    description:
      'Eight projects across web, blockchain, and voice. Each one shows the problem, the build, and the result.',
  },
  services: {
    title: 'What I do',
    description:
      'I handle the interface, the service behind it, and the infrastructure it depends on.',
  },
  voice: {
    title: 'A sample call',
    description:
      'A scripted demo of an inbound receptionist. It listens, checks a calendar, and confirms a new time. No audio leaves the browser.',
    cta: 'Discuss a voice agent',
  },
  process: {
    title: 'How a project runs',
    description:
      'Four stages, weekly demos, and a fixed scope. You always know what is being built and what it costs.',
  },
  stats: { label: 'By the numbers' },
  about: { title: 'About me' },
}