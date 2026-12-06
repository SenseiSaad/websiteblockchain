/**
 * Recorded demo calls, copied from the Voice/ folder into public/audio/.
 * To replace a file: drop a new MP3 into public/audio, update `audio`, then
 * update `duration` and `highlights` to match the new recording.
 *
 * `peaks` is a 72-bar waveform generated from each recording. It is only for
 * display; the player still works if you replace the audio without updating it.
 */

export const demos = [
  {
    id: 'dental',
    tab: 'Dental',
    industry: 'Healthcare',
    direction: 'Inbound',
    title: 'Appointment scheduling',
    description:
      'A new patient calls about a cleaning. The agent confirms the practice, checks availability, and books the next open slot.',
    audio: '/audio/dental.mp3',
    duration: 109.17,
    highlights: [
      'Greets the caller and confirms which clinic they reached',
      'Checks live calendar availability for the requested week',
      'Books the appointment and sends a text confirmation',
    ],
    peaks: [0.645, 0.547, 0.432, 1.0, 0.653, 0.468, 0.28, 0.668, 0.722, 0.67, 0.618, 0.524, 0.794, 0.424, 0.419, 0.091, 0.643, 0.713, 0.701, 0.651, 0.547, 0.706, 0.627, 0.482, 0.594, 0.497, 0.459, 0.466, 0.662, 0.757, 0.599, 0.72, 0.641, 0.619, 0.716, 0.647, 0.54, 0.508, 0.744, 0.799, 0.661, 0.634, 0.536, 0.648, 0.45, 0.685, 0.487, 0.316, 0.713, 0.689, 0.742, 0.699, 0.607, 0.641, 0.633, 0.599, 0.62, 0.499, 0.562, 0.441, 0.649, 0.833, 0.668, 0.844, 0.672, 0.676, 0.806, 0.826, 0.613, 0.576, 0.613, 0.466],
  },
  {
    id: 'insurance',
    tab: 'Insurance',
    industry: 'Financial services',
    direction: 'Outbound',
    title: 'Renewal follow-up',
    description:
      'An outbound check-in on a policy renewal. The agent confirms the current cover and books a review with an advisor.',
    audio: '/audio/insurance-outbound.mp3',
    duration: 135.72,
    highlights: [
      'Confirms it is speaking with the right policyholder',
      'Checks whether cover or contact details have changed',
      'Books a renewal review with an advisor',
    ],
    peaks: [1.0, 0.725, 0.785, 0.546, 0.375, 0.675, 0.52, 0.754, 0.767, 0.808, 0.493, 0.256, 0.485, 0.564, 0.78, 0.754, 0.702, 0.264, 0.92, 0.803, 0.475, 0.592, 0.356, 0.651, 0.605, 0.559, 0.408, 0.83, 0.477, 0.49, 0.502, 0.813, 0.472, 0.439, 0.834, 0.623, 0.633, 0.705, 0.618, 0.759, 0.654, 0.807, 0.879, 0.933, 0.295, 0.348, 0.425, 0.957, 0.605, 0.677, 0.439, 0.377, 0.349, 0.482, 0.577, 0.759, 0.138, 0.485, 0.797, 0.949, 0.603, 0.903, 0.53, 0.654, 0.187, 0.726, 0.852, 0.579, 0.593, 0.274, 0.246, 0.244],
  },
  {
    id: 'real-estate',
    tab: 'Real estate',
    industry: 'Real estate',
    direction: 'Outbound',
    title: 'Lead reactivation',
    description:
      'A cold lead is invited back into the market. The agent finds out what the buyer wants and books a viewing.',
    audio: '/audio/real-estate-reactivation.mp3',
    duration: 121.18,
    highlights: [
      'Reopens the conversation with context from the old enquiry',
      'Confirms budget, area, and timing',
      'Books a viewing and updates the CRM',
    ],
    peaks: [0.91, 0.76, 0.384, 0.878, 0.79, 0.553, 0.606, 0.724, 0.762, 0.964, 0.55, 0.654, 0.856, 0.703, 0.586, 0.791, 0.589, 0.79, 0.622, 0.76, 0.759, 0.475, 0.604, 0.619, 0.788, 0.657, 0.759, 0.787, 0.691, 0.788, 1.0, 0.622, 0.442, 0.762, 0.299, 0.913, 0.552, 0.639, 0.704, 0.787, 0.637, 0.642, 0.851, 0.757, 0.655, 0.552, 0.813, 0.8, 0.724, 0.791, 0.686, 0.685, 0.637, 0.601, 0.788, 0.823, 0.79, 0.601, 0.997, 0.729, 0.726, 0.585, 0.519, 0.588, 0.571, 0.617, 0.762, 0.69, 0.644, 0.81, 0.76, 0.7],
  },
  {
    id: 'software',
    tab: 'Software',
    industry: 'Software',
    direction: 'Inbound',
    title: 'Demo booking',
    description:
      'A prospect asks for a product demo. The agent qualifies the team and the use case, then books time with sales.',
    audio: '/audio/software-demo-booking.mp3',
    duration: 70.84,
    highlights: [
      'Captures the caller’s team size and current setup',
      'Qualifies the use case against demo criteria',
      'Books a demo and sends the calendar invite',
    ],
    peaks: [1.0, 0.662, 0.476, 0.487, 0.319, 0.589, 0.102, 0.741, 0.452, 0.488, 0.295, 0.102, 0.718, 0.346, 0.678, 0.307, 0.473, 0.361, 0.102, 0.102, 0.617, 0.37, 0.48, 0.102, 0.102, 0.636, 0.474, 0.516, 0.3, 0.706, 0.434, 0.331, 0.294, 0.102, 0.704, 0.576, 0.102, 0.102, 0.71, 0.461, 0.517, 0.465, 0.352, 0.102, 0.622, 0.46, 0.525, 0.102, 0.425, 0.564, 0.7, 0.401, 0.567, 0.529, 0.356, 0.489, 0.69, 0.488, 0.375, 0.672, 0.407, 0.102, 0.564, 0.571, 0.471, 0.374, 0.41, 0.701, 0.446, 0.102, 0.581, 0.183],
  },
  {
    id: 'technology',
    tab: 'IT support',
    industry: 'Technology',
    direction: 'Inbound',
    title: 'Support triage',
    description:
      'A customer calls with a technical issue. The agent gathers the details, raises a ticket, and sets the next step.',
    audio: '/audio/technology-support.mp3',
    duration: 82.13,
    highlights: [
      'Identifies the product and the problem',
      'Collects the account and reproduction details',
      'Creates a ticket and confirms the response window',
    ],
    peaks: [0.961, 0.684, 0.809, 0.537, 0.096, 0.612, 0.303, 0.459, 0.501, 0.337, 0.08, 0.986, 1.0, 0.827, 0.711, 0.929, 0.516, 0.569, 0.725, 0.45, 0.474, 0.468, 0.397, 0.182, 0.08, 1.0, 0.963, 0.938, 0.844, 0.749, 0.625, 0.371, 0.522, 0.37, 0.08, 0.975, 1.0, 0.841, 0.656, 0.621, 0.649, 0.9, 0.547, 0.311, 0.7, 0.392, 0.577, 0.514, 0.457, 0.43, 0.458, 0.08, 0.995, 0.897, 0.634, 0.436, 0.612, 0.366, 0.629, 0.531, 0.08, 0.996, 0.934, 0.789, 0.928, 0.918, 0.757, 0.631, 0.534, 0.686, 0.498, 0.16],
  },
]