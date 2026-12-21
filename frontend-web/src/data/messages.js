import { minutesAgo } from '../lib/format';

// One thread per pair of people, regardless of who wrote first.
export const threadKey = (a, b) => [a, b].sort().join('_');

// Canned answers for the demo chat (a real backend would deliver real replies).
export const AUTO_REPLIES = [
  'Sounds good to me!',
  'Thanks for the message, talk soon.',
  'Great idea, let us do it.',
  'Got it. See you on campus!',
  'Nice! Tell me more later.',
];

const thread = (a, b, messages, unread = {}) => [
  threadKey(a, b),
  {
    messages: messages.map(([from, text, ago], i) => ({ id: `s-${a}-${b}-${i}`, from, text, at: minutesAgo(ago) })),
    unread,
  },
];

export const SEED_THREADS = Object.fromEntries([
  thread('u1', 'u2', [
    ['u2', 'Hey Amira! Are you coming to the Git workshop on Thursday?', 95],
    ['u1', 'Yes! Should I bring my laptop?', 90],
    ['u2', 'Definitely. We will push a first repo together.', 62],
  ], { u1: 1 }),
  thread('u1', 'u3', [
    ['u3', 'Did you see the notebook I shared for the AI circle?', 1500],
    ['u1', 'Not yet, I will read it tonight.', 1490],
    ['u3', 'No rush! Tell me what you think.', 1480],
  ]),
  thread('u1', 'u6', [
    ['u1', 'Good morning Dr. Mansour, is the Docker lab open for questions on Wednesday?', 3000],
    ['u6', 'Yes, come by at 2pm and bring your compose file.', 2950],
  ]),
  thread('u2', 'u3', [
    ['u2', 'Can you review my pull request when you have a minute?', 700],
    ['u3', 'Sure, I will look at it after class.', 650],
  ]),
  thread('u2', 'u4', [
    ['u4', 'Are you joining the CTF team on Saturday?', 400],
  ], { u2: 1 }),
  thread('u3', 'u5', [
    ['u5', 'Your chart colors are so clean, teach me!', 900],
    ['u3', 'Ha, I will bring my palette to the next meeting.', 880],
  ]),
]);
export const INCOMING_DEMO = [
  'Hey! Are you free for a quick chat later today?',
  'Did you see the new announcement in the clubs section?',
  'Good to see you online. Can I ask you something?',
];