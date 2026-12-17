import { defineConfig } from 'vite';

// The site has two pages. Vite needs to know about both so it builds both.
export default defineConfig({
  build: {
    rolldownOptions: {
      input: {
        main: 'index.html',
        about: 'about.html',
      },
    },
  },
});
