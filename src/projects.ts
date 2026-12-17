// All project content lives here, separate from the layout.
// To add a project: copy one object, change the values. Nothing else needs to change.

export type Category = 'school' | 'volunteer' | 'personal';

export interface Project {
  title: string;
  stamp: string; // 3-letter code shown in the passport stamp, like an airport code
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
    stamp: 'SPD',
    category: 'school',
    year: 2026,
    from: 'Online dice games are easy to cheat when the dice are rolled in the browser',
    to: 'A full-stack poker dice game where the server rolls the dice, with matchmaking, tournaments, an ELO leaderboard, JWT login and admin pages',
    crew: 'Team project – I built most of the backend and helped on the frontend',
    baggage: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    title: 'Ruff Rest – Web of Things',
    stamp: 'WOT',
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
    stamp: 'HCA',
    category: 'school',
    year: 2026,
    from: 'The Human-Centered AI Lab at NTNU Gjøvik needed one place for equipment, seminars and research',
    to: 'A full-stack website with real-time equipment rental, seminar sign-up with capacity limits, searchable research projects, admin pages and a screen mode for the lab display',
    crew: 'Team of 4 – project lead; built most of it, especially the backend, Docker setup and CI workflows',
    baggage: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Docker', 'GitHub Actions'],
  },
  {
    title: 'Gjøvik Technology Racing',
    stamp: 'GTR',
    category: 'volunteer',
    year: 2025,
    from: 'The student racing team needed a website to present the team, its car and its sponsors',
    to: 'A website showing the Aeroswan One (built for Shell Eco-marathon 2026), the team members, sponsors and partners',
    crew: 'Web development lead',
    baggage: ['HTML', 'SCSS', 'JavaScript', 'PHP'],
    liveUrl: 'https://www.gjoviktech.no',
  },
  {
    title: 'Darling Student Association',
    stamp: 'DRL',
    category: 'volunteer',
    year: 2026,
    from: 'Design students and businesses needed one place to find Darling’s events and services',
    to: 'A website for the student association for Design students at NTNU Gjøvik',
    crew: 'Member of the web development team',
    baggage: ['HTML', 'SCSS', 'React', 'Sanity'],
    liveUrl: 'https://www.darlinglinjeforening.no',
  },
  {
    title: 'Discord Moderation Bot',
    stamp: 'BOT',
    category: 'personal',
    year: 2026,
    from: 'Keeping a Discord server friendly without a moderator watching the chat all the time',
    to: 'A bot that spots banned words or word combinations, puts the user in a 60-second timeout and replies with a GIF',
    crew: 'Solo project',
    baggage: ['Node.js', 'discord.js'],
  },
];
