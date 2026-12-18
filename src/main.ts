// Fonts are installed with npm and bundled by Vite, so no requests go to Google
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import './style.css';
import { inject } from '@vercel/analytics';
import { projects, type Category, type Project, type Screenshot } from './projects';
import { splitFlap } from './splitFlap';
import { destinations } from './destinations';
import { createPassport } from './passport';
import { showConsoleGreeting } from './consoleGreeting';

// Vercel Web Analytics: counts visits, without cookies
inject();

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
  // Top strip, like the header on a real boarding pass
  const top = document.createElement('p');
  top.className = 'card-top';
  top.textContent = `Boarding pass · ${project.category} · ${project.year}`;

  const stamp = document.createElement('span');
  stamp.className = 'stamp stamp-large';
  stamp.textContent = String(project.year);
  stamp.setAttribute('aria-hidden', 'true');

  const title = document.createElement('h3');
  title.textContent = project.title;

  // From (the problem) ✈ To (the solution)
  const route = document.createElement('div');
  route.className = 'card-route';
  const plane = document.createElement('span');
  plane.className = 'card-plane';
  plane.textContent = '✈';
  plane.setAttribute('aria-hidden', 'true');
  route.append(createField('From · the problem', project.from), plane, createField('To · the solution', project.to));

  const crew = createField('Crew', project.crew);

  // Baggage: the technologies, as small tags
  const baggageLabel = document.createElement('p');
  baggageLabel.className = 'card-label';
  baggageLabel.textContent = 'Baggage';
  const baggage = document.createElement('ul');
  baggage.className = 'visa-list';
  for (const technology of project.baggage) {
    const item = document.createElement('li');
    item.textContent = technology;
    baggage.append(item);
  }

  // Gates: only show the links that exist
  const gates = document.createElement('div');
  gates.className = 'card-gates';
  if (project.liveUrl) gates.append(createLink('Live site ↗', project.liveUrl));
  if (project.repoUrl) gates.append(createLink('GitHub ↗', project.repoUrl));

  const body = document.createElement('div');
  body.className = 'card-body';
  body.append(stamp, title, route);
  // The screenshots come right after the explanation, before crew and baggage
  if (project.images) body.append(createCarousel(project.images));
  body.append(crew, baggageLabel, baggage, gates);

  tripDetail.replaceChildren(top);


  tripDetail.append(body);
}

// The screenshots, one at a time, with ← and → buttons and a "1 / 3" counter
function createCarousel(images: Screenshot[]): HTMLElement {
  const carousel = document.createElement('figure');
  carousel.className = 'card-carousel';

  // The picture or video that is shown now. show() swaps it for the next one.
  let media = createMedia(images[0]);

  const caption = document.createElement('figcaption');
  caption.className = 'card-caption';

  const captionText = document.createElement('span');

  const previous = document.createElement('button');
  previous.type = 'button';
  previous.textContent = '←';
  previous.setAttribute('aria-label', 'Previous screenshot');

  const count = document.createElement('span');
  count.className = 'card-count';

  const next = document.createElement('button');
  next.type = 'button';
  next.textContent = '→';
  next.setAttribute('aria-label', 'Next screenshot');

  const controls = document.createElement('div');
  controls.className = 'card-controls';
  controls.append(previous, count, next);

  caption.append(captionText);
  // With only one screenshot there is nothing to flip through, so no buttons
  if (images.length > 1) caption.append(controls);
  carousel.append(media, caption);

  let current = 0;

  function show(index: number): void {
    current = index;
    const newMedia = createMedia(images[index]);
    media.replaceWith(newMedia);
    media = newMedia;
    captionText.textContent = images[index].caption;
    count.textContent = `${index + 1} / ${images.length}`;
    previous.disabled = index === 0;
    next.disabled = index === images.length - 1;
  }

  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));

  show(0);
  return carousel;
}

// A screenshot becomes an <img>. A short screen recording (.mp4) becomes a <video>:
// a video is much smaller than a GIF, so the page loads less data. It only plays when the visitor presses play.
function createMedia(screenshot: Screenshot): HTMLImageElement | HTMLVideoElement {
  if (!screenshot.src.endsWith('.mp4')) {
    const image = document.createElement('img');
    image.className = 'card-image';
    image.src = screenshot.src;
    image.alt = screenshot.alt;
    return image;
  }

  const video = document.createElement('video');
  video.className = 'card-image';
  video.src = screenshot.src;
  if (screenshot.poster) video.poster = screenshot.poster; // still image shown before it starts
  video.setAttribute('aria-label', screenshot.alt);
  video.controls = true; // the visitor starts and stops the video
  video.loop = true;
  video.playsInline = true; // play inside the page on iPhone, not in fullscreen
  return video;
}

// A small label with a text under it, like the fields on a boarding pass
function createField(label: string, text: string): HTMLDivElement {
  const labelElement = document.createElement('p');
  labelElement.className = 'card-label';
  labelElement.textContent = label;

  const textElement = document.createElement('p');
  textElement.className = 'card-value';
  textElement.textContent = text;

  const field = document.createElement('div');
  field.append(labelElement, textElement);
  return field;
}

function createLink(text: string, href: string): HTMLAnchorElement {
  const link = document.createElement('a');
  link.textContent = text;
  link.href = href;
  // Open in a new tab. rel="noopener" stops the new page from reaching back to this one.
  link.target = '_blank';
  link.rel = 'noopener';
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

// Easter eggs on the board. Clicking a word in the name: the click lands on its .flap-word.
const [playName, playTitle] = playBoard;
const nameWords = document.querySelector<HTMLElement>('.board h1')!;
const SHOW_EGG_MS = 4000; // how long the easter egg stays before it flips back
let surnameClicks = 0;

nameWords.addEventListener('click', (event) => {
  const word = (event.target as HTMLElement).closest('.flap-word');
  const wordIndex = [...nameWords.querySelectorAll('.flap-word')].indexOf(word as Element);

  // Middle name (word 2): flip the title line
  if (wordIndex === 1) {
    playTitle('Not French btw');
    setTimeout(() => playTitle('Web Developer'), SHOW_EGG_MS);
  }

  // Surname (word 3), clicked 5 times: flip it to 2021
  if (wordIndex === 2) {
    surnameClicks++;
    if (surnameClicks === 5) {
      surnameClicks = 0;
      playName('Iselin Chantelle 2021');
      setTimeout(() => playName('Iselin Chantelle Holt'), SHOW_EGG_MS);
    }
  }
});
document.querySelector('#year')!.textContent = String(new Date().getFullYear());


// Passport: the countries go on the stamp pages, 8 stamps per page
const STAMPS_PER_PAGE = 8;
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

showConsoleGreeting();
