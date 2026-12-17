// The Passport: a booklet that shows the cover when closed, and two pages (a spread) when open.
// The arrows turn the pages, and the contents buttons jump straight to a page.

export function createPassport(wrap: HTMLElement): void {
  const book = wrap.querySelector<HTMLElement>('.passport-book')!;
  const spreads = [...book.querySelectorAll<HTMLElement>('.passport-spread')];
  const prev = wrap.querySelector<HTMLButtonElement>('.passport-prev')!;
  const next = wrap.querySelector<HTMLButtonElement>('.passport-next')!;
  const counter = wrap.querySelector<HTMLElement>('.passport-counter')!;
  let current = 0;

  function show(index: number): void {
    current = index;
    spreads.forEach((spread, i) => (spread.hidden = i !== index));
    book.classList.toggle('is-open', index > 0); // the cover (index 0) is the closed book
    prev.disabled = index === 0;
    next.disabled = index === spreads.length - 1;
    counter.textContent = index === 0 ? 'Cover' : `Pages ${index * 2 - 1}–${index * 2} of ${(spreads.length - 1) * 2}`;
  }

  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));

  // Each contents button has data-goto with the id of a page. Open the spread that holds it.
  wrap.querySelectorAll<HTMLButtonElement>('[data-goto]').forEach((button) => {
    button.addEventListener('click', () => {
      const page = document.getElementById(button.dataset.goto!)!;
      show(spreads.findIndex((spread) => spread.contains(page)));
    });
  });

  show(0);
}
