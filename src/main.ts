// Fonts are installed with npm and bundled by Vite, so no requests go to Google
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import './style.css';
import { projects, type Category, type Project } from './projects';
import { splitFlap } from './splitFlap';
import { destinations } from './destinations';
import { createPassport } from './passport';

// Three-letter text for each category stamp
const stampLabels: Record<Category, string> = {
  school: 'SCH',
  volunteer: 'VOL',
  personal: 'PER',
};

const tripList = document.querySelector<HTMLOListElement>('#trip-list')!;
const tripDetail = document.querySelector<HTMLElement>('#trip-detail')!;

// Fills the boarding card with one project. textContent (not innerHTML) keeps the text safe.
function showTrip(project: Project): void {
  const title = document.createElement('h3');
  title.textContent = project.title;

  const meta = document.createElement('p');
  meta.textContent = `${project.category} · ${project.year}`;

  const route = document.createElement('p');
  route.textContent = `From: ${project.from} → To: ${project.to}`;

  const crew = document.createElement('p');
  crew.textContent = `Crew: ${project.crew}`;

  const baggage = document.createElement('p');
  baggage.textContent = `Baggage: ${project.baggage.join(', ')}`;

  const stamp = document.createElement('span');
  stamp.className = 'stamp stamp-large';
  stamp.textContent = `${project.stamp} ${project.year}`;
  stamp.setAttribute('aria-hidden', 'true');

  tripDetail.replaceChildren(stamp, title, meta, route, crew, baggage);

  // Gate: only show the links that exist
  if (project.liveUrl) tripDetail.append(createLink('Live site', project.liveUrl));
  if (project.repoUrl) tripDetail.append(createLink('GitHub', project.repoUrl));
}

function createLink(text: string, href: string): HTMLAnchorElement {
  const link = document.createElement('a');
  link.textContent = text;
  link.href = href;
  return link;
}

// Builds the side menu with every project and opens the first one.
function showTrips(): void {
  const items = projects.map((project) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.addEventListener('click', () => selectTrip(button, project));

    const stamp = document.createElement('span');
    stamp.className = `stamp stamp-${project.category}`;
    stamp.textContent = stampLabels[project.category];
    stamp.title = project.category; // full word on hover
    button.append(stamp, project.title);

    const item = document.createElement('li');
    item.append(button);
    return item;
  });
  tripList.replaceChildren(...items);

  selectTrip(tripList.querySelector('button')!, projects[0]);
}

function selectTrip(button: HTMLButtonElement, project: Project): void {
  tripList.querySelectorAll('button').forEach((b) => b.removeAttribute('aria-current'));
  button.setAttribute('aria-current', 'true');
  showTrip(project);
}

showTrips();
// Departure board: plays when the page loads, and again each time the hero scrolls back into view
const playBoard = [...document.querySelectorAll<HTMLElement>('.split-flap')].map(splitFlap);
const boardObserver = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) playBoard.forEach((play) => play());
});
boardObserver.observe(document.querySelector('.board')!);
document.querySelector('#year')!.textContent = String(new Date().getFullYear());


// Passport: the countries go on the stamp pages, 7 stamps per page
const STAMPS_PER_PAGE = 7;
document.querySelectorAll<HTMLElement>('.stamp-page').forEach((page, pageIndex) => {
  const heading = document.createElement('p');
  heading.className = 'page-heading';
  heading.textContent = 'Stamps';

  const list = document.createElement('ul');
  list.className = 'stamp-list';
  const start = pageIndex * STAMPS_PER_PAGE;
  for (const destination of destinations.slice(start, start + STAMPS_PER_PAGE)) {
    const stamp = document.createElement('span');
    stamp.className = destination.pending ? 'stamp stamp-pending' : 'stamp';
    stamp.textContent = destination.code;

    const item = document.createElement('li');
    item.append(stamp, ` ${destination.name}`);
    list.append(item);
  }

  page.replaceChildren(heading, list);
});

createPassport(document.querySelector('.passport-wrap')!);
