// Mock directory. Passwords are plain text because this is a frontend-only demo.
// When the backend exists, delete this file's passwords and call the real API.
export const ROLE_LABELS = { student: 'Student', teacher: 'Teacher', staff: 'Admin Staff' };

export const USERS = [
  {
    id: 'u1', fullName: 'Amira Ben Ali', email: 'amira.benali@horizon-university.tn', password: 'amira123',
    role: 'student', roleDetail: 'Software Engineering', joined: 'September 2024',
    bio: 'Second-year software engineering student. I love web apps, hackathons and Thursday coffee at the library.',
  },
  {
    id: 'u2', fullName: 'Yassine Trabelsi', email: 'yassine.trabelsi@horizon-university.tn', password: 'yassine123',
    role: 'student', roleDetail: 'Software Engineering', joined: 'September 2023',
    bio: 'Lead of the Code Club. Git evangelist. Ask me anything about open source.',
  },
  {
    id: 'u3', fullName: 'Lina Hamdi', email: 'lina.hamdi@horizon-university.tn', password: 'lina123',
    role: 'student', roleDetail: 'Data Science and AI', joined: 'September 2023',
    bio: 'Curious about machine learning and honest charts. I run the AI and Data Circle.',
  },
  {
    id: 'u4', fullName: 'Omar Khelifi', email: 'omar.khelifi@horizon-university.tn', password: 'omar123',
    role: 'student', roleDetail: 'Cybersecurity', joined: 'September 2022',
    bio: 'Capture the flag player and coffee enthusiast. Breaking things so they can be fixed.',
  },
  {
    id: 'u5', fullName: 'Nour Jebali', email: 'nour.jebali@horizon-university.tn', password: 'nour123',
    role: 'student', roleDetail: 'Digital Design', joined: 'September 2024',
    bio: 'Illustrator and poster maker. I lead the Design Collective and I love bold colors.',
  },
  {
    id: 'u6', fullName: 'Dr. Karim Mansour', email: 'karim.mansour@horizon-university.tn', password: 'karim123',
    role: 'teacher', roleDetail: 'Cloud and DevOps', joined: 'February 2019',
    bio: 'Teaching cloud, containers and the art of reading logs. Office hours on Wednesday afternoons.',
  },
  {
    id: 'u7', fullName: 'Prof. Salma Ayari', email: 'salma.ayari@horizon-university.tn', password: 'salma123',
    role: 'teacher', roleDetail: 'Web Technologies', joined: 'September 2017',
    bio: 'Web technologies and accessibility. Good HTML is the best HTML.',
  },
  {
    id: 'u8', fullName: 'Mehdi Zouari', email: 'mehdi.zouari@horizon-university.tn', password: 'mehdi123',
    role: 'teacher', roleDetail: 'Embedded Systems', joined: 'September 2020',
    bio: 'Embedded systems teacher and mentor of the Robotics Club.',
  },
  {
    id: 'u9', fullName: 'Sonia Gharbi', email: 'sonia.gharbi@horizon-university.tn', password: 'sonia123',
    role: 'staff', roleDetail: 'Student Affairs', joined: 'January 2018',
    bio: 'Student Affairs. I help with clubs, events and anything that needs a signature.',
  },
  {
    id: 'u10', fullName: 'Horizon Admin', email: 'admin@horizon-university.tn', password: 'admin123',
    role: 'staff', roleDetail: 'Platform Administration', joined: 'September 2024',
    bio: 'Verifies new accounts and keeps the Horizon network running smoothly.',
  },
  {
    // Pending account: login is refused until an admin verifies it
    id: 'u11', fullName: 'Ines Rekik', email: 'ines.rekik@horizon-university.tn', password: 'ines123',
    role: 'student', roleDetail: 'Software Engineering', joined: 'December 2026', status: 'pending',
    bio: '',
  },
];

const isActive = (u) => u.status !== 'pending';

export const ACTIVE_USER_IDS = USERS.filter(isActive).map((u) => u.id);
export const DEMO_ACCOUNTS = USERS.filter(isActive);

export const getUserById = (id) => USERS.find((u) => u.id === id) || null;