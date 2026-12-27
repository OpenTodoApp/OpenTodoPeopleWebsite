// @ts-check
// The OpenTodo People website: static pages built by Astro, served by nginx (Dockerfile), deployed with Coolify.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://people.open-todo.app',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap()],
  prefetch: false,
});
