export const TONE_CLASSES = {
  blue: 'bg-[#EAF1FF] text-[#1D4ED8]',
  yellow: 'bg-[#FFF6DA] text-[#7A5200]',
  peach: 'bg-[#FFEBD9] text-[#9A3412]',
};

export const CLUBS = [
  {
    id: 'cc', name: 'Code Club', short: 'CC', category: 'Coding', tone: 'yellow', leadId: 'u2',
    description: 'Weekly workshops, pair programming and small projects. Beginners and experts sit at the same table.',
    nextEvent: 'Git and GitHub workshop · Thursday 4:00 PM · Lab 3',
    memberIds: ['u2', 'u1', 'u3', 'u6'],
  },
  {
    id: 'rb', name: 'Robotics Club', short: 'RB', category: 'Engineering', tone: 'blue', leadId: 'u8',
    description: 'We design, build and test robots. This term: line-following and obstacle avoidance.',
    nextEvent: 'Robot testing day · Friday 3:00 PM · Workshop room',
    memberIds: ['u8', 'u2', 'u4'],
  },
  {
    id: 'dc', name: 'Design Collective', short: 'DC', category: 'Design', tone: 'peach', leadId: 'u5',
    description: 'Posters, illustrations and interfaces. We make the campus look good, one project at a time.',
    nextEvent: 'Open day poster contest · Wednesday 5:00 PM · Studio B',
    memberIds: ['u5', 'u1', 'u3'],
  },
  {
    id: 'cs', name: 'CyberSec Society', short: 'CS', category: 'Security', tone: 'blue', leadId: 'u4',
    description: 'Capture the flag practice, security talks and safe hacking challenges.',
    nextEvent: 'CTF warm-up · Saturday 10:00 AM · Lab 1',
    memberIds: ['u4', 'u2', 'u6'],
  },
  {
    id: 'ai', name: 'AI and Data Circle', short: 'AI', category: 'Data', tone: 'yellow', leadId: 'u3',
    description: 'Reading groups and hands-on notebooks about machine learning, data and ethics.',
    nextEvent: 'Image classifier walkthrough · Monday 5:30 PM · Room 204',
    memberIds: ['u3', 'u1', 'u7'],
  },
  {
    id: 'ev', name: 'Culture and Events', short: 'CE', category: 'Culture', tone: 'peach', leadId: 'u9',
    description: 'Open days, concerts, the clubs fair and everything that makes campus feel alive.',
    nextEvent: 'Spring clubs fair planning · Tuesday 2:00 PM · Student Affairs',
    memberIds: ['u9', 'u5', 'u10'],
  },
];

export const getClub = (id) => CLUBS.find((c) => c.id === id) || null;