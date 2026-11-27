// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  trailingSlash: "always",
  site: "https://www.cedarwolfbuild.ca",
  base: "/",
  integrations: [
    sitemap({
      filter: (page) => !/\/(thank-you|work)\/$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
