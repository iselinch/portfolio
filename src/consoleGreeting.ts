// A hidden hello for developers (and recruiters) who open the browser console.
// Imported on every page, so it shows no matter where they open DevTools.

const pass = `
┌──────────────────────────────────────────────┐
│  ✈  BOARDING PASS · DEVTOOLS CLASS          │
├──────────────────────────────────────────────┤
│  PASSENGER   You, the curious one            │
│  FROM        Inspect element                 │
│  TO          You hiring me                   │
│  GATE        iselinchantelle.no/#contact     │
│  STATUS      Boarding now                    │
└──────────────────────────────────────────────┘`;

export function showConsoleGreeting(): void {
  console.log(`%c${pass}`, 'color: #e8743b; font-family: monospace; font-size: 12px;');
  console.log(
    '%cYou opened the console, so you care about what is under the hood. So do I.\n' +
      'The source code is here: https://github.com/iselinch/portfolio',
    'font-family: monospace; font-size: 12px;',
  );
}
