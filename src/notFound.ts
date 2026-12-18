// Script for 404.html: the cancelled board, the lost luggage tag and Harry.
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import './style.css';
import { splitFlap } from './splitFlap';

document.querySelector('#year')!.textContent = String(new Date().getFullYear());

// Play the board once when the page opens
document.querySelectorAll<HTMLElement>('.split-flap').forEach((element) => splitFlap(element)());

// The luggage tag shows the address the visitor tried to open
document.querySelector('#lost-path')!.textContent = window.location.pathname;

// Harry wags and barks when you click him. The class is removed when the animation ends,
// so it can play again on the next click.
const harry = document.querySelector<HTMLButtonElement>('.harry')!;
const bubble = document.querySelector<HTMLElement>('.harry-bubble')!;
const barks = ['Woof!', 'Woof woof!', 'Got any treats?', 'Harry ate this page.'];
let barkIndex = 0;

harry.addEventListener('click', () => {
  bubble.textContent = barks[barkIndex];
  barkIndex = (barkIndex + 1) % barks.length; // start over after the last one
  harry.classList.add('is-wagging');
});
harry.addEventListener('animationend', () => harry.classList.remove('is-wagging'));

// A hello for developers who open the console
console.log(
  '%c✈  Snooping around in DevTools? Let\'s talk: https://iselinchantelle.no/#contact',
  'color: #e8743b; font-family: monospace; font-size: 14px;',
);
