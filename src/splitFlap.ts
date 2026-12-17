// Turns the text of an element into split-flap letters that flip through
// random characters before they land on the right one, like a departure board.

const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const FLIP_SPEED_MS = 60; // time between each flip

// Builds the letter tiles and returns a function that plays the animation.
export function splitFlap(element: HTMLElement): () => void {
  const text = element.textContent?.trim().toUpperCase() ?? '';

  // Screen readers read the label, and skip the single letters
  element.setAttribute('aria-label', text);

  // One group per word, so a word never breaks over two lines
  const flaps: HTMLSpanElement[] = [];
  const words = text.split(' ').map((word) => {
    const wordGroup = document.createElement('span');
    wordGroup.className = 'flap-word';
    wordGroup.setAttribute('aria-hidden', 'true');

    for (const char of word) {
      const flap = document.createElement('span');
      flap.className = 'flap';
      flap.textContent = char;
      flap.dataset.char = char; // remember the right letter
      wordGroup.append(flap);
      flaps.push(flap);
    }
    return wordGroup;
  });
  element.replaceChildren(...words);

  let timers: number[] = [];

  return function play(): void {
    // Respect users who have turned off animations in their system settings
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Stop a run that is still going, so two runs don't fight
    timers.forEach(clearInterval);
    timers = [];

    flaps.forEach((flap, index) => {
      const finalChar = flap.dataset.char ?? '';

      // Letters further to the right flip a little longer, so the word settles from left to right
      let flipsLeft = 8 + index * 2;

      const timer = setInterval(() => {
        if (flipsLeft === 0) {
          flap.textContent = finalChar;
          clearInterval(timer);
          return;
        }
        flap.textContent = CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
        flipsLeft--;
      }, FLIP_SPEED_MS);

      timers.push(timer);
    });
  };
}
