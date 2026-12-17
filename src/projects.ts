// All project content lives here, separate from the layout.
// To add a project: copy one object, change the values. Nothing else needs to change.

export type Category = 'school' | 'volunteer' | 'personal';

export interface Project {
  title: string;
  category: Category;
  year: number;
  from: string; // the problem
  to: string; // the solution
  crew: string; // team and my role
  baggage: string[]; // technologies
  liveUrl?: string; // "?" = optional
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    title: 'Spanish Poker Dice',
    category: 'school',
    year: 2026,
    from: 'Online dice games are easy to cheat when the dice are rolled in the browser',
    to: 'A full-stack poker dice game where the server rolls the dice, with matchmaking, tournaments, an ELO leaderboard, JWT login and admin pages',
    crew: 'Team project – I built most of the backend and helped on the frontend',
    baggage: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    title: 'Ruff Rest – Web of Things',
    category: 'school',
    year: 2026,
    from: 'Dogs with separation anxiety need home-alone training, but you can’t see how they cope while you’re away',
    to: 'A harness with an accelerometer streams data over MQTT to a Raspberry Pi that classifies each second as resting or restless, runs training sessions with live view, reports and push alerts to a phone app',
    crew: 'Team of 5 (3 web developers, 2 interaction designers) – I built the backend, made smaller frontend fixes and took part in ideation',
    baggage: ['ESP32', 'MQTT', 'Node.js', 'Express', 'SQLite', 'React Native', 'Expo'],
    repoUrl: 'https://github.com/iselinch/ruff-rest',
  },
  {
    title: 'HCAI Lab',
    category: 'school',
    year: 2026,
    from: 'The Human-Centered AI Lab at NTNU Gjøvik needed one place for equipment, seminars and research',
    to: 'A full-stack website with real-time equipment rental, seminar sign-up with capacity limits, searchable research projects, admin pages and a screen mode for the lab display',
    crew: 'Team of 4 – project lead; built most of it, especially the backend, Docker setup and CI workflows',
    baggage: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Docker', 'GitHub Actions'],
  },
  {
    title: 'Discord Moderation Bot',
    category: 'personal',
    year: 2026,
    from: 'Keeping a Discord server friendly without a moderator watching the chat all the time',
    to: 'A bot that spots banned words or word combinations, puts the user in a 60-second timeout and replies with a GIF',
    crew: 'Solo project',
    baggage: ['Node.js', 'discord.js'],
  },
];
