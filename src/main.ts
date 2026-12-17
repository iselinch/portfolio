import './style.css';
import { projects, type Project } from './projects';

const list = document.querySelector<HTMLUListElement>('#project-list')!;
const filterButtons = document.querySelectorAll<HTMLButtonElement>('[data-filter]');

// Builds one boarding card. textContent (not innerHTML) keeps the text safe.
function createCard(project: Project): HTMLLIElement {
  const card = document.createElement('li');
  card.className = 'boarding-card';
  card.dataset.category = project.category;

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

  card.append(title, meta, route, crew, baggage);

  // Gate: only show the links that exist
  if (project.liveUrl) card.append(createLink('Live site', project.liveUrl));
  if (project.repoUrl) card.append(createLink('GitHub', project.repoUrl));

  return card;
}

function createLink(text: string, href: string): HTMLAnchorElement {
  const link = document.createElement('a');
  link.textContent = text;
  link.href = href;
  return link;
}

function showProjects(filter: string): void {
  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  list.replaceChildren(...visible.map(createCard));

  filterButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => showProjects(button.dataset.filter ?? 'all'));
});

showProjects('all');
document.querySelector('#year')!.textContent = String(new Date().getFullYear());
