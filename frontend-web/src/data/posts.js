import { minutesAgo } from '../lib/format';

export const SEED_POSTS = [
  {
    id: 'p1', authorId: 'u2', clubId: 'cc', createdAt: minutesAgo(38),
    text: 'Code Club is hosting a hands-on Git and GitHub workshop this Thursday at 4pm in Lab 3. Bring your laptop. Beginners are very welcome!',
    likedBy: ['u3', 'u4', 'u5'],
    comments: [{ id: 'c1', authorId: 'u3', text: 'Count me in!', createdAt: minutesAgo(25) }],
  },
  {
    id: 'p2', authorId: 'u6', clubId: null, createdAt: minutesAgo(180),
    text: 'Reminder: the Cloud and DevOps mini-project deadline moves to Friday. Please upload your Docker setup notes before then so I can review them over the weekend.',
    likedBy: ['u1', 'u2'],
    comments: [{ id: 'c2', authorId: 'u1', text: 'Thank you, Dr. Mansour!', createdAt: minutesAgo(120) }],
  },
  {
    id: 'p3', authorId: 'u9', clubId: 'ev', createdAt: minutesAgo(300),
    text: 'Student Affairs update: registration for the spring clubs fair is now open. Each club can book one table through our office before the end of the month.',
    likedBy: ['u5'],
    comments: [],
  },
  {
    id: 'p4', authorId: 'u3', clubId: 'ai', createdAt: minutesAgo(540),
    text: 'Our AI and Data Circle meets on Monday to walk through a small image classifier from scratch. No prior experience needed, just curiosity.',
    likedBy: ['u1', 'u7', 'u2', 'u6'],
    comments: [],
  },
  {
    id: 'p5', authorId: 'u5', clubId: 'dc', createdAt: minutesAgo(1440),
    text: 'The poster contest for the open day is live! Theme: "Our campus, our colors". Send your design to the Design Collective by next Wednesday.',
    likedBy: ['u1', 'u3'],
    comments: [{ id: 'c3', authorId: 'u9', text: 'Cannot wait to see the entries.', createdAt: minutesAgo(1300) }],
  },
  {
    id: 'p6', authorId: 'u4', clubId: 'cs', createdAt: minutesAgo(1700),
    text: 'Capture the flag warm-up this Saturday. Teams of three, beginner friendly. We will cover basic web challenges first.',
    likedBy: ['u2'],
    comments: [],
  },
  {
    id: 'p7', authorId: 'u7', clubId: null, createdAt: minutesAgo(2900),
    text: 'The new reading list for Web Technologies is on the course page. Start with the chapter on accessibility, it will help with your next lab.',
    likedBy: ['u1', 'u3', 'u5'],
    comments: [],
  },
  {
    id: 'p8', authorId: 'u8', clubId: 'rb', createdAt: minutesAgo(4300),
    text: 'Robotics Club: the line-following robots are ready for testing. Come to the workshop room on Friday afternoon and bring your sensor kits.',
    likedBy: ['u4'],
    comments: [],
  },
];