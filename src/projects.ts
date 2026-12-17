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
    year: 2025,
    from: 'TODO: the problem',
    to: 'TODO: the solution',
    crew: 'TODO: team and my role',
    baggage: ['MongoDB', 'Express', 'React', 'Node.js'],
    repoUrl: 'TODO',
  },
  {
    title: 'Web of Things: Dog Activity Tracker',
    category: 'school',
    year: 2025,
    from: 'TODO: the problem',
    to: 'An accelerometer that logs my dog’s activity',
    crew: 'TODO: team and my role',
    baggage: ['TODO'],
  },
  {
    title: 'HCAI Lab',
    category: 'school',
    year: 2025,
    from: 'TODO: the problem',
    to: 'TODO: the solution',
    crew: 'TODO: team and my role',
    baggage: ['TODO'],
  },
  {
    title: 'Discord Bot',
    category: 'personal',
    year: 2025,
    from: 'TODO: the problem',
    to: 'TODO: the solution',
    crew: 'Solo project',
    baggage: ['TODO'],
  },
];
