// Script for about.html
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import './style.css';
import { inject } from '@vercel/analytics';
import { createRouteGlobe } from './routeGlobe';
import { showConsoleGreeting } from './consoleGreeting';

// Vercel Web Analytics: counts visits, without cookies
inject();

document.querySelector('#year')!.textContent = String(new Date().getFullYear());

// The Route: a made-up globe with the plane on its way to the next stop
createRouteGlobe(document.querySelector('.route-globe')!, [...document.querySelectorAll<HTMLLIElement>('.route li')]);

showConsoleGreeting();
