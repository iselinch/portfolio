// All project content lives here, separate from the layout.
// To add a project: copy one object, change the values. Nothing else needs to change.
// To add screenshots: put the images in public/projects/ and list them in images.

export type Category = 'school' | 'volunteer' | 'personal';

export interface Screenshot {
  src: string; // an image, or a short .mp4 screen recording (plays like a GIF)
  alt: string; // short description of the screenshot, for screen readers
  caption: string; // short text shown under the screenshot
  poster?: string; // for a video: the still image shown before it starts
}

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
  images?: Screenshot[]; // shown one at a time, with ← and → buttons
}

export const projects: Project[] = [
  {
    title: 'Spanish Poker Dice',
    category: 'school',
    year: 2026,
    from: 'Combining different projects and merging them into a MERN full-stack game',
    to: 'A dice game where the server rolls the dice, with matchmaking, tournaments, an ELO leaderboard, JWT login and admin pages',
    crew: 'Team project - I built most of the backend and helped on the frontend',
    baggage: ['MongoDB', 'Express', 'React', 'Node.js'],
    liveUrl: 'https://spanish-poker-dice.vercel.app/',
    images: [
      {
        src: '/projects/poker-dice-table.webp',
        alt: 'A game in progress in Spanish Poker Dice: five dice on a green table, with Roll and Done buttons',
        caption: 'A best of three match on the game table',
      },
      {
        src: '/projects/poker-dice-lobby.webp',
        alt: 'The lobby in Spanish Poker Dice',
        caption: 'The lobby, where you find a table to join',
      },
      {
        src: '/projects/poker-dice-leaderboard.webp',
        alt: 'The ELO leaderboard in Spanish Poker Dice',
        caption: 'The ELO leaderboard',
      },
    ],
  },
  {
    title: 'Ruff Rest',
    category: 'school',
    year: 2026,
    from: 'Dogs need home-alone training, but you can’t see how they cope while you’re away. A project for web of things',
    to: 'A harness with an accelerometer streams data over MQTT to a Raspberry Pi that classifies each second as resting or restless, runs training sessions with live view, reports and push alerts to a phone app',
    crew: 'Team of 5 (3 web developers, 2 interaction designers) – I built the backend, made smaller frontend fixes and took part in ideation',
    baggage: ['ESP32', 'MQTT', 'Node.js', 'Express', 'SQLite', 'React Native', 'Expo', 'Figjam'],
    repoUrl: 'https://github.com/iselinch/ruff-rest',
    images: [
      {
        src: '/projects/ruff-rest-session.mp4',
        poster: '/projects/ruff-rest-session-poster.webp',
        alt: 'The Ruff Rest app during a training session: a graph shows when the dog is calm and when it is restless',
        caption: 'A training session in the app (sped up)',
      },
      {
        src: '/projects/ruff-rest-live.webp',
        alt: 'Live view showing the dog as restless, with a movement graph for the last 5 minutes',
        caption: 'Live view of the movement data',
      },
    ],
  },
  {
    title: 'HCAI Lab',
    category: 'school',
    year: 2026,
    from: 'The Human-Centered AI Lab at NTNU Gjøvik tasked us with creating a new website/hub',
    to: 'A full-stack website with real-time equipment rental, seminar sign-up with capacity limits, searchable research projects, admin pages and a screen mode for the lab display',
    crew: 'Team of 4 - project lead; built most of it, especially the backend, Docker setup and CI workflows',
    baggage: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Docker', 'GitHub Actions', 'Figma'],
    images: [
      { src: '/projects/hcai-home.webp', alt: 'The HCAI Lab website homepage', caption: 'The homepage' },
      { src: '/projects/hcai-rental.webp', alt: 'The equipment rental page', caption: 'Equipment rental' },
      { src: '/projects/hcai-seminars.webp', alt: 'The seminars page', caption: 'Seminars with sign-up' },
      { src: '/projects/hcai-research.webp', alt: 'The research projects page', caption: 'Research projects' },
    ],
  },
  {
    title: 'Gjøvik Technology Racing',
    category: 'volunteer',
    year: 2025,
    from: 'The student racing team needed a website to present the team, its car and its sponsors',
    to: 'A website showing the Aeroswan One (built for Shell Eco-marathon 2026), the team members, sponsors and partners',
    crew: 'Web development lead',
    baggage: ['HTML', 'SCSS', 'JavaScript', 'PHP'],
    liveUrl: 'https://www.gjoviktech.no',
    images: [
      { src: '/projects/gtr-home.webp', alt: 'The GTR homepage with the team car', caption: 'The GTR homepage' },
    ],
  },
  {
    title: 'Darling Student Association',
    category: 'volunteer',
    year: 2026,
    from: 'Design students and businesses needed one place to find Darling’s events and services. We were tasked to redesign the whole website',
    to: 'A website for the student association for Design students at NTNU Gjøvik',
    crew: 'Member of the web development team',
    baggage: ['HTML', 'SCSS', 'React', 'Sanity'],
    liveUrl: 'https://www.darlinglinjeforening.no',
    images: [
      { src: '/projects/darling-home.webp', alt: 'The Darling Student Association homepage', caption: 'The Darling homepage' },
    ],
  },
  {
    title: 'Discord Moderation Bot',
    category: 'personal',
    year: 2026,
    from: 'Keeping the peace in a Discord server',
    to: 'A bot that spots banned words or word combinations, puts the user in a 60-second timeout and replies with a GIF',
    crew: 'Solo project',
    baggage: ['Node.js', 'discord.js'],
  },
];
