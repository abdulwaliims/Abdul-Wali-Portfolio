export const profile = {
  name: 'Abdul Wali',
  title: 'Software Engineering Student | Flutter Developer | Python Programmer',
  tagline: 'Turning ideas into practical software solutions.',
  supporting: 'Building applications, exploring new technologies, and solving real-world problems through code.',
  university: 'Institute of Management Sciences (IMSciences), Peshawar, Pakistan',
  degree: 'Bachelor of Science in Software Engineering',
  semester: '5th Semester',
  cgpa: '3.74 / 4.00',
  location: 'Peshawar, Pakistan',
  github: 'https://github.com/abdulwaliims',
  linkedin: 'https://linkedin.com/in/abdul-wali-40a56b385',
  email: 'abdul.wali6272@gmail.com',
  introduction:
    'I am a Software Engineering student at the Institute of Management Sciences, Peshawar, with a strong interest in mobile application development and software engineering. I work with Flutter, Dart, C++, Python, Java, and SQL. I enjoy building practical applications, solving programming problems, and continuously improving my development skills. I am currently looking for opportunities to learn, collaborate, and contribute to real-world software projects.',
};

// Add your actual image to public/profile/ and set src to its relative path.
// Example path: profile/abdul-wali.jpg. Leave null to show the honest placeholder.
export const profilePhoto: { src: string | null; alt: string } = {
  src: null,
  alt: 'Portrait of Abdul Wali',
};

export const heroBadges = ['Flutter', 'Dart', 'C++', 'Python', 'Java', 'SQL'];

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const aboutParagraphs = [
  'I am Abdul Wali, a Software Engineering student at the Institute of Management Sciences (IMSciences), Peshawar. I am passionate about building software applications and exploring modern technologies.',
  'My development journey includes working with Flutter, Dart, C++, Python, Java, and database technologies. Through academic and personal projects, I have gained practical experience in programming, application development, database management, and problem-solving.',
  'I enjoy learning new technologies, improving my development skills, and working on meaningful projects.',
];

export const aboutCards = [
  { label: 'Degree', value: 'BS Software Engineering' },
  { label: 'University', value: 'IMSciences' },
  { label: 'Semester', value: '5th' },
  { label: 'Focus', value: 'Mobile & Software Development' },
];

export const interests = [
  'Mobile application development with Flutter',
  'Android development with Java and XML',
  'Database-driven systems and SQL',
  'Programming and problem-solving',
];

export type SkillGroupKey = 'languages' | 'mobile' | 'database' | 'web' | 'tools';
export const skillGroups: { key: SkillGroupKey; title: string; note: string; items: string[] }[] = [
  { key: 'languages', title: 'Programming Languages', note: 'Core', items: ['C++', 'Python', 'Dart', 'Java', 'SQL'] },
  { key: 'mobile', title: 'Mobile Development', note: 'Primary focus', items: ['Flutter', 'Android Development', 'XML', 'Firebase'] },
  { key: 'database', title: 'Database', note: 'Storage', items: ['MySQL', 'SQLite'] },
  { key: 'web', title: 'Web Development', note: 'Web', items: ['HTML', 'CSS', 'Flask'] },
  { key: 'tools', title: 'Development Tools', note: 'Workflow', items: ['Git', 'GitHub', 'Android Studio', 'MySQL Workbench'] },
];

export type ProjectVisualKind = 'immigration' | 'todo' | 'calculator' | 'quiz' | 'chat' | 'flutter-calc';
export type LinkKind = 'repo' | 'oibsip' | 'profile';
export const projects: {
  id: string; title: string; description: string; tech: string[]; url: string;
  linkKind: LinkKind; visual: ProjectVisualKind; category: string;
}[] = [
  {
    id: 'immigration', title: 'Country Immigration Management System', category: 'Academic team project',
    description: 'An academic team project built with Python, Flask, and MySQL. The database schema models countries, travelers, visas, ports, and border crossings, with records for blacklists and overstays. Flask connects the application to the MySQL database.',
    tech: ['Python', 'Flask', 'MySQL'], url: 'https://github.com/abdulwaliims/country-immigration-system', linkKind: 'repo', visual: 'immigration',
  },
  {
    id: 'todo', title: 'Android To-Do List Application', category: 'Android',
    description: 'An Android task manager implemented in Java with XML layouts. Supports user authentication and task creation, editing, and deletion, using SQLite for local task storage and SharedPreferences for application preferences.',
    tech: ['Java', 'XML', 'SQLite', 'SharedPreferences'], url: 'https://github.com/abdulwaliims/OIBSIP', linkKind: 'oibsip', visual: 'todo',
  },
  {
    id: 'calculator', title: 'Android Calculator', category: 'Android',
    description: 'A Java-based Android calculator developed in Android Studio, with an XML-defined interface. Combines calculator input and arithmetic operations with a mobile layout to practice Android application logic and interface design.',
    tech: ['Java', 'XML', 'Android Studio'], url: 'https://github.com/abdulwaliims/OIBSIP', linkKind: 'oibsip', visual: 'calculator',
  },
  {
    id: 'quiz', title: 'General Knowledge Quiz App', category: 'Android',
    description: 'An Android general knowledge quiz built in Java with XML layouts in Android Studio. Presents questions and answer choices through an interactive mobile interface, connecting user input with the quiz flow.',
    tech: ['Java', 'XML', 'Android Studio'], url: 'https://github.com/abdulwaliims/OIBSIP', linkKind: 'oibsip', visual: 'quiz',
  },
  {
    id: 'whatsapp', title: 'WhatsApp UI Clone', category: 'Flutter',
    description: 'A messaging-inspired interface built with Flutter and Dart. Uses reusable widgets, custom screen layouts, and navigation to practice responsive mobile UI composition. This is a UI project, not a live messaging service.',
    tech: ['Flutter', 'Dart'], url: 'https://github.com/abdulwaliims', linkKind: 'profile', visual: 'chat',
  },
  {
    id: 'calculator-ui', title: 'Calculator UI', category: 'Flutter',
    description: 'A calculator interface built with Flutter and Dart, composing the display and keypad with Flutter widgets. Focuses on layout structure, widget reuse, and mobile interface styling rather than a backend or database.',
    tech: ['Flutter', 'Dart'], url: 'https://github.com/abdulwaliims', linkKind: 'profile', visual: 'flutter-calc',
  },
];

export const linkLabel: Record<LinkKind, string> = {
  repo: 'View Repository',
  oibsip: 'View in OIBSIP Repository',
  profile: 'View GitHub Profile',
};

export const education = [
  {
    degree: 'Bachelor of Science in Software Engineering',
    school: 'Institute of Management Sciences (IMSciences), Peshawar',
    period: 'September 2024 – Present',
    detail: 'Currently studying in 5th Semester.',
    cgpa: profile.cgpa,
    current: true,
  },
  {
    degree: 'Diploma in Information Technology (DIT)',
    school: 'Government College of Management Sciences, Ghalanai, District Mohmand',
    period: null,
    detail: null,
    cgpa: null,
    current: false,
  },
];

export const certifications: {
  title: string; provider: string | null; platform: string; tags: string[];
  verificationUrl: string | null;
}[] = [
  { title: 'Build a Mobile App with Firebase', provider: 'Scrimba', platform: 'Coursera', tags: ['Firebase', 'Mobile'], verificationUrl: null },
  { title: 'Flutter and Dart Learning / Certification', provider: null, platform: 'Coursera', tags: ['Flutter', 'Dart'], verificationUrl: null },
];

export const featuredRepos = [
  { name: 'country-immigration-system', description: 'Country Immigration Management System — Python, Flask, MySQL.', url: 'https://github.com/abdulwaliims/country-immigration-system' },
  { name: 'OIBSIP', description: 'Android projects: To-Do List, Calculator and General Knowledge Quiz — Java, XML.', url: 'https://github.com/abdulwaliims/OIBSIP' },
];

export const CV_PATH = 'cv/AbdulWali_CV.pdf';
