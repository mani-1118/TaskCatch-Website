// All text and links live here, so you can update the site without touching components.

export const links = {
  apk: 'https://drive.google.com/file/d/11VywPydwxU-MWIu93e_zqRJDAZbeCCR4/view?usp=sharing',
  video: 'https://drive.google.com/file/d/1duhvVgPyIDiRwJEifM0kK4FZasWo67Up/view',
  videoEmbed: 'https://drive.google.com/file/d/1duhvVgPyIDiRwJEifM0kK4FZasWo67Up/preview',
  github: 'https://github.com/mani-1118/TaskCatch-GitHub',
};

export const nav = [
  ['about', 'About'],
  ['features', 'Features'],
  ['how', 'How it works'],
  ['screens', 'In Action'],
  ['demo', 'Demo'],
  ['tech', 'Technology'],
  ['download', 'Download'],
];

export const features = [
  { icon: 'BellRing', title: 'Smart notification capture', text: 'Reads notification previews only from the apps you tick. You can also share text to TaskCatch or add a task yourself.', wide: true },
  { icon: 'ScanText', title: 'Task detection', text: 'Finds the action, date and time in a message, and suggests a time when the message is vague.', wide: true },
  { icon: 'ThumbsUp', title: 'You approve first', text: 'Approve, edit or reject, from the app or straight from the notification.' },
  { icon: 'Flag', title: 'Priority with a reason', text: 'Each task gets High, Medium or Low priority and a category.' },
  { icon: 'AlarmClock', title: 'Reminders', text: 'Advance reminders, snooze and selectable sounds, restored after a restart.' },
  { icon: 'Repeat', title: 'Recurring tasks', text: 'Daily, weekdays, weekly, monthly or a custom interval.' },
  { icon: 'MessageCircle', title: 'Offline assistant', text: 'A rule-based chat screen to ask about tasks and manage them.' },
  { icon: 'ListChecks', title: 'Tracking', text: 'Today, Upcoming, Overdue, Needs Review and more, with search, filter and sort.' },
  { icon: 'CalendarClock', title: 'Clashes and forgotten items', text: 'Warns about overlapping tasks, highlights old ones and can add approved tasks to Google Calendar.' },
  { icon: 'Languages', title: 'Multilingual understanding', text: 'English, plus partial support for Hindi, Telugu, Tamil, Kannada, Malayalam, Bengali and Marathi.' },
];

export const steps = [
  { title: 'A message arrives', text: 'A notification comes in from an app you chose to watch.' },
  { title: 'The text is analysed', text: 'Noise is filtered out, the language is detected and the intent is classified on your phone.' },
  { title: 'The commitment is picked out', text: 'Date, time, priority, category and a short title are extracted.' },
  { title: 'You decide', text: 'A notification asks you to approve, edit or reject the task.' },
  { title: 'The reminder is scheduled', text: 'Approved tasks are saved and you are reminded on time.' },
];

export const screens = [
  { src: 'register', w: 720, h: 1507, title: 'Create account', text: 'Password rules, terms and privacy policy.' },
  { src: 'login', w: 720, h: 1507, title: 'Log in', text: 'Accounts are stored on the phone.' },
  { src: 'sources', w: 720, h: 1486, title: 'Sources', text: 'Only the apps you tick are read.' },
  { src: 'dashboard', w: 720, h: 1496, title: 'Dashboard', text: 'Captured tasks with priority, category, source app and language.' },
  { src: 'approval', w: 720, h: 1222, title: 'Approval notification', text: 'A WhatsApp message becomes a task to approve, edit or reject.' },
  { src: 'reminder', w: 720, h: 1005, title: 'Reminder', text: 'Mark it completed, snooze it or open the task.' },
  { src: 'assistant', w: 720, h: 1491, title: 'Assistant', text: 'Ask what is due today or how privacy works.' },
];

export const tech = [
  { icon: 'Coffee', name: 'Java 8 and XML', text: 'App logic and native screens' },
  { icon: 'BrainCircuit', name: 'Apache OpenNLP 1.9.4', text: 'Maximum entropy intent classifier, with grammar rules' },
  { icon: 'Database', name: 'SQLite', text: 'Tasks and accounts stored on the device' },
  { icon: 'BellRing', name: 'NotificationListenerService', text: 'Capture from the apps you select' },
  { icon: 'AlarmClock', name: 'AlarmManager', text: 'Reminders through broadcast receivers' },
  { icon: 'CalendarClock', name: 'Calendar Provider', text: 'One-way sync to Google Calendar' },
  { icon: 'ShieldCheck', name: 'PBKDF2', text: 'Salted password hashes' },
  { icon: 'FlaskConical', name: 'JUnit', text: '22 tests for language, security and task logic' },
];
