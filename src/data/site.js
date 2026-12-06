/**
 * Site copy. Edit the brand, offer, features, process, FAQ and form here.
 */

export const site = {
  brand: 'Clearline',
  domain: 'clearline.voice',
  email: 'hello@clearline.voice',
  description: 'A voice agent portfolio: five recorded AI calls across five industries.',
  nav: [
    { id: 'work', label: 'Work' },
    { id: 'how-it-works', label: 'How it works' },
    { id: 'use-cases', label: 'Use cases' },
    { id: 'faq', label: 'FAQ' },
  ],
}

export const hero = {
  eyebrow: 'Voice agent portfolio',
  headline: ['Voices that', 'do the work.'],
  intro:
    'A portfolio of AI voice agents across healthcare, insurance, real estate, software, and support. Press play to hear complete, recorded calls.',
  primaryCta: 'Hear the work',
  secondaryCta: 'Book a consultation',
  note: 'Five recorded calls · 1:10 to 2:15 · headphones recommended',
  preview: {
    label: 'Sample call',
    company: 'Northwind Dental',
    caller: 'Dana Whitfield',
    callerType: 'New patient',
    agentLine:
      'Thursday at 9:15 works. I’ll text you the confirmation and a short intake form.',
    outcome: 'Booked · Thursday, 9:15 am',
    meta: ['Answered in 1.2s', 'SMS confirmation', 'Summary sent'],
    duration: '00:42',
  },
}

export const partners = [
  { name: 'ElevenLabs', role: 'Voice', mark: 'bars' },
  { name: 'Retell AI', role: 'Live agents', mark: 'ring' },
  { name: 'Twilio', role: 'Telephony', mark: 'dot' },
  { name: 'OpenAI', role: 'Reasoning', mark: 'spark' },
]

export const workSection = {
  eyebrow: 'Selected voice work',
  title: 'Five voices. Real call flows.',
  intro:
    'Complete recorded calls across healthcare, insurance, real estate, software, and support. Choose a voice to load its full call.',
  gridTitle: 'All voice samples',
}

export const features = {
  eyebrow: 'What the agent handles',
  title: 'The calls that eat your day.',
  intro:
    'Every call is different. The agent follows your rules, stays within your calendar, and knows when to bring in a person.',
  items: [
    {
      icon: 'phone',
      title: 'Answers on the first ring',
      text: 'Overflow, after-hours, and lunchtime calls get picked up immediately — in your brand voice, with the right location details.',
    },
    {
      icon: 'calendar',
      title: 'Books and reschedules',
      text: 'Checks your calendar in real time, offers real availability, books or moves the appointment, and sends a confirmation by text.',
    },
    {
      icon: 'route',
      title: 'Qualifies and routes',
      text: 'Asks the questions your team would ask. High-value or sensitive calls transfer to a person with a summary attached.',
    },
    {
      icon: 'file',
      title: 'Every call summarized',
      text: 'Transcript, outcome, and next step land in your inbox or CRM. No sticky notes, no missed follow-ups.',
    },
  ],
}

export const howItWorks = {
  eyebrow: 'How it works',
  title: 'From your call flow to live in weeks.',
  intro:
    'No new phone system to learn. We build the agent, test it against real scenarios, and stay close after launch.',
  steps: [
    {
      number: '01',
      timing: 'Week 1',
      title: 'Map the calls',
      text: 'We review the calls you already take and write the flows, questions, and handoff rules your agent needs.',
    },
    {
      number: '02',
      timing: 'Weeks 2–3',
      title: 'Build and test',
      text: 'Pick the voice, connect your calendar and CRM, and test the awkward edge cases before anyone hears it live.',
    },
    {
      number: '03',
      timing: 'Week 4',
      title: 'Go live and tune',
      text: 'Route a number or overflow line to the agent. We listen to real calls and tune the first two weeks with you.',
    },
  ],
  note: 'Most projects go live in two to three weeks. Complex integrations may take longer.',
}

export const useCases = {
  eyebrow: 'Where it fits',
  title: 'Built for teams that live on the phone.',
  intro:
    'If a missed call is a missed customer, an agent can hold the line while your team does the work only people can do.',
  items: [
    {
      title: 'Clinics and healthcare',
      text: 'New-patient intake, rescheduling, reminders, and after-hours coverage.',
    },
    {
      title: 'Home services',
      text: 'Quote requests, dispatch, and job confirmations without a phone tag loop.',
    },
    {
      title: 'Real estate',
      text: 'Lead reactivation, qualification, and viewing bookings.',
    },
    {
      title: 'Software sales',
      text: 'Inbound demo requests, qualification, and clean handoffs to reps.',
    },
  ],
  image: {
    src: '/images/support-agent.jpg',
    alt: 'Customer support agent wearing a headset at her desk',
    credit: 'Photo by Jep Gambardella / Pexels',
    creditUrl: 'https://www.pexels.com/photo/woman-working-as-a-call-center-agent-7689734/',
  },
}

export const faq = {
  eyebrow: 'FAQ',
  title: 'The questions worth asking.',
  items: [
    {
      q: 'Will callers know it’s an AI?',
      a: 'The voice is natural, but we don’t disguise what it is. Your agent can introduce itself as a virtual assistant and hand off to a person at any point.',
    },
    {
      q: 'Can it book appointments?',
      a: 'Yes. The agent checks your calendar in real time, offers available slots, books or reschedules, and sends confirmations. You keep control of which calendars and appointment types it can touch.',
    },
    {
      q: 'What happens when it can’t help?',
      a: 'It transfers to a person with the transcript and a short summary. You decide which calls transfer, where they go, and what happens after hours.',
    },
    {
      q: 'Which systems does it connect to?',
      a: 'Calendars, CRMs, ticketing tools, SMS, and standard phone systems. The live agent runs on Retell AI and the voice on ElevenLabs; integrations depend on your stack.',
    },
    {
      q: 'How long does setup take?',
      a: 'Most agents go live in two to three weeks, including testing. Complex integrations or unusual call flows can take longer, and we scope that before starting.',
    },
    {
      q: 'How do you handle recordings and data?',
      a: 'Recording, consent, retention, and access are agreed before launch. We default to collecting only what the agent needs to handle the call.',
    },
  ],
}

export const consultation = {
  title: 'Book a 20-minute call.',
  intro:
    'Bring one call flow and the calendar you use. We’ll show you how an agent would handle it, live.',
  bullets: [
    'A live walkthrough of a relevant call',
    'The integrations and effort required',
    'A launch plan with dates and pricing',
  ],
  email: 'hello@clearline.voice',
  volumeOptions: [
    'Under 100 calls a month',
    '100–500 calls a month',
    '500–2,000 calls a month',
    '2,000+ calls a month',
  ],
  /**
   * Paste a Formspree endpoint here to POST the form. Left empty, the form
   * validates and shows the success state locally. See README.
   */
  endpoint: '',
}

export const footer = {
  line: 'A voice agent portfolio for teams that live on the phone.',
  note: 'Built on ElevenLabs and Retell AI.',
}