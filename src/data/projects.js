/**
 * Selected work. `category` drives the filters; `result` is the short outcome
 * shown at the foot of every card.
 *
 * To use a real screenshot, add `image: '/screens/meridian.png'`.
 */

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'blockchain', label: 'Blockchain' },
  { id: 'voice', label: 'Voice agents' },
]

export const categoryLabels = {
  web: 'Web',
  blockchain: 'Blockchain',
  voice: 'Voice',
}

export const projects = [
  {
    id: 'meridian',
    title: 'Meridian',
    category: 'blockchain',
    year: '2025',
    tagline: 'Treasury visibility for a small DeFi fund.',
    result: 'Close: 5 days → 1 afternoon',
    overview:
      'A read-only treasury dashboard for a digital-asset fund. It indexes wallet activity, tracks cost basis per asset, and exports a report that matches the custodian’s format.',
    problem:
      'The operations team reconciled positions in spreadsheets across twelve wallets and three chains. Month-end took five days and still disagreed with the custodian.',
    solution:
      'I indexed on-chain activity into Postgres and built the dashboard around the questions finance actually asks: what do we hold, what did it cost, and where did it move. Read-only keys only.',
    outcome:
      'Month-end close went from five days to one afternoon. The auditor now treats the dashboard as the source of truth.',
    stack: ['React', 'TypeScript', 'Node.js', 'Postgres', 'Ethers.js', 'AWS'],
    tags: ['DeFi', 'Reporting', 'Dashboard'],
    links: { live: '[LIVE URL]', github: '[GITHUB URL]' },
    preview: 'dashboard',
  },
  {
    id: 'kestrel',
    title: 'Kestrel',
    category: 'blockchain',
    year: '2025',
    tagline: 'Token-gated access without the wallet prompts.',
    result: 'Access tickets: down 80%',
    overview:
      'A gated library for a research collective of 1,900 members. Sign-in is one signed message, access is checked server-side, and nothing sensitive reaches the client.',
    problem:
      'Members held the token but abandoned the signature flow. The old Discord bot kept letting people in after they had sold, which made the membership promise meaningless.',
    solution:
      'Sign-In With Ethereum for sessions, a periodic balance check against the chain, and gating enforced on every server request rather than in the UI.',
    outcome:
      '1,900 members onboarded in the first month. Access-related support tickets dropped by roughly 80%.',
    stack: ['Next.js', 'SIWE', 'Solidity', 'viem', 'Postgres', 'Vercel'],
    tags: ['Token gating', 'Auth', 'Community'],
    links: { live: '[LIVE URL]', github: '[GITHUB URL]' },
    preview: 'gate',
  },
  {
    id: 'ledgerline',
    title: 'Ledgerline',
    category: 'blockchain',
    year: '2024',
    tagline: 'A review workspace for smart-contract auditors.',
    result: 'Audit cycles: 40% shorter',
    overview:
      'A workspace built with three audit firms to replace the shared document every review ended up in. Findings are structured records tied to commits, tests, and remediation status.',
    problem:
      'Audits lived in exported documents. Developers lost track of which findings were fixed, and reviewers retraced the same commits twice.',
    solution:
      'Findings with severity, location, and a link to the fixing commit. Status rolls up into a client-ready report generated from the same data the team works in.',
    outcome:
      'Review cycles shortened by about 40%. Three firms now run every engagement through it.',
    stack: ['React', 'Django', 'Python', 'Slither', 'Postgres'],
    tags: ['Security', 'Audits', 'Tooling'],
    links: { live: '[LIVE URL]', github: '[GITHUB URL]' },
    preview: 'audit',
  },
  {
    id: 'northwind-ops',
    title: 'Northwind Ops',
    category: 'web',
    year: '2024',
    tagline: 'One board for 60 daily freight routes.',
    result: 'Dispatch errors: near zero',
    overview:
      'An operations console for a regional freight company. Dispatchers see live route state, exceptions, and driver confirmations in one board, with an audit trail behind every change.',
    problem:
      'Routes were tracked across four spreadsheets. A single stale cell put a truck at the wrong dock, and nobody could say who changed what.',
    solution:
      'One board with optimistic updates, exception flags, and SMS confirmations for drivers. Every change is logged, so “who moved this?” has an answer.',
    outcome:
      'Dispatch errors fell to near zero in the first quarter. The team saves about two hours of admin per shift.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Twilio', 'Docker'],
    tags: ['Logistics', 'Realtime', 'SaaS'],
    links: { live: '[LIVE URL]', github: '[GITHUB URL]' },
    preview: 'ops',
  },
  {
    id: 'atelier-nord',
    title: 'Atelier Nord',
    category: 'web',
    year: '2023',
    tagline: 'A storefront for a print studio.',
    result: 'Order value: up 34%',
    overview:
      'A storefront and print configurator for a studio selling limited editions. Paper, frame, and size choices update price and lead time live, with shipping bands by region.',
    problem:
      'Editions sold through DMs. Sizing, framing, and shipping quotes were manual, slow, and occasionally wrong in the studio’s favour.',
    solution:
      'A configurator with a real pricing model, a quiet checkout, and copy that sounds like the studio rather than a template.',
    outcome:
      'Average order value rose 34%. The studio stopped quoting by hand entirely.',
    stack: ['React', 'Shopify Storefront API', 'Node.js', 'Vercel'],
    tags: ['Commerce', 'Configurator', 'Editorial'],
    links: { live: '[LIVE URL]', github: '[GITHUB URL]' },
    preview: 'store',
  },
  {
    id: 'frontdesk',
    title: 'Frontdesk',
    category: 'voice',
    year: '2025',
    tagline: 'A receptionist for after-hours calls.',
    result: '380 after-hours bookings',
    overview:
      'An inbound voice agent for a six-clinic dental group. It answers overflow calls, checks the real calendar, books or reschedules, and escalates anything clinical to the on-call line.',
    problem:
      'Around 40% of calls arrived outside office hours. Missed bookings went to the practice down the road, and nobody knew how many.',
    solution:
      'Twilio for telephony, a realtime LLM for conversation, and a tightly scoped calendar tool. Escalation rules are explicit, and every call produces a transcript and summary.',
    outcome:
      '380 after-hours bookings in the first three months. Average answer time is under two seconds.',
    stack: ['Twilio Voice', 'OpenAI Realtime', 'Node.js', 'Postgres', 'Redis'],
    tags: ['Voice', 'Booking', 'Healthcare'],
    links: { live: '[LIVE URL]', github: '[GITHUB URL]' },
    preview: 'reception',
  },
  {
    id: 'relay',
    title: 'Relay',
    category: 'voice',
    year: '2026',
    tagline: 'Outbound calls that respect the person on the line.',
    result: '22% of leads booked',
    overview:
      'An outbound qualification agent for a B2B sales team. It calls inbound leads within their local calling window, adapts its questions by industry, and books qualified conversations into the CRM.',
    problem:
      'Reps spent mornings dialling leads that were never going to buy, and afternoons catching up on the follow-ups that mattered.',
    solution:
      'A compliant dialer with calling windows, instant opt-out handling, and a script grounded in the client’s own qualification criteria. Every call is scored and written back to HubSpot.',
    outcome:
      '22% of qualified leads booked a meeting. The team tripled calling capacity without adding headcount.',
    stack: ['LiveKit', 'Deepgram', 'OpenAI', 'Python', 'HubSpot API'],
    tags: ['Outbound', 'CRM', 'Automation'],
    links: { live: '[LIVE URL]', github: '[GITHUB URL]' },
    preview: 'dialer',
  },
  {
    id: 'parallax',
    title: 'Parallax',
    category: 'web',
    year: '2024',
    tagline: 'A design system for a fintech platform.',
    result: 'UI defects: down 70%',
    overview:
      'A design system and documentation site for a fintech platform. It covers foundations, 38 components with keyboard and screen-reader behavior, and migration notes for every release.',
    problem:
      'Three products looked like three companies. Every team maintained its own buttons, tables, and modals, and accessibility was rebuilt each time.',
    solution:
      'Tokenized foundations, a small component API with documented states, and a docs site with live examples and copy-ready snippets. Versioned releases and visual regression checks in CI.',
    outcome:
      'UI defects caused by inconsistency dropped 70%. New screens ship in days instead of weeks.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Storybook', 'Chromatic', 'Figma'],
    tags: ['Design systems', 'Accessibility', 'Documentation'],
    links: { live: '[LIVE URL]', github: '[GITHUB URL]' },
    preview: 'system',
  },
]