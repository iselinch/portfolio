import { defineConfig } from 'vite';

// The site has three pages (404.html is shown when a page does not exist).
// Vite needs to know about all of them so it builds them.
export default defineConfig({
  build: {
    rolldownOptions: {
      input: {
        main: 'index.html',
        about: 'about.html',
        notFound: '404.html',
      },
    },
  },
});
