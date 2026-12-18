// Turns the text of an element into split-flap letters that flip through
// random characters before they land on the right one, like a departure board.

const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const FLIP_SPEED_MS = 60; // time between each flip

// Builds the letter tiles and returns a function that plays the animation.
// play() flips every letter again. play('New text') flips only the letters that change.
export function splitFlap(element: HTMLElement): (newText?: string) => void {
  let flaps: HTMLSpanElement[] = [];

  // Makes one tile per letter, and puts them in the element
  function build(text: string): void {
    text = text.trim().toUpperCase();

    // Screen readers read this hidden text, and skip the single letters
    const readableText = document.createElement('span');
    readableText.className = 'visually-hidden';
    readableText.textContent = text;

    // One group per word, so a word never breaks over two lines
    flaps = [];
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
    element.replaceChildren(readableText, ...words);
  }

  build(element.textContent ?? '');

  let timers: number[] = [];

  return function play(newText?: string): void {
    // Which tiles should flip: all of them, or only the ones that get a new letter
    let flapsToFlip = flaps;
    if (newText) {
      const oldChars = flaps.map((flap) => flap.dataset.char);
      build(newText);
      flapsToFlip = flaps.filter((flap, index) => flap.dataset.char !== oldChars[index]);
    }

    // Respect users who have turned off animations in their system settings
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Stop a run that is still going, so two runs don't fight
    timers.forEach(clearInterval);
    timers = [];

    flapsToFlip.forEach((flap, index) => {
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
