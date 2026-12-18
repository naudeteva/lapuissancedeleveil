// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.lapuissancedeleveil.com',

  // Sortie statique (Cloudflare Pages sert dist/ tel quel — pas d'adapter nécessaire).
  output: 'static',

  build: {
    // Génère les fichiers .html servis sans extension par Cloudflare Pages.
    format: 'file',
  },

  // On gère le HTML à la main (port fidèle) : pas de reformatage/compression Astro.
  compressHTML: false,

  integrations: [
    sitemap({
      // Exclut la page d'embed Calendly (utilitaire, hors index — comme l'ancien sitemap)
      filter: (page) => !page.includes('/prendre-rdv'),
      // Cloudflare Pages redirige les URL .html vers les URL publiques sans extension.
      serialize(item) {
        const url = new URL(item.url);
        url.pathname = url.pathname.replace(/\/$/, '').replace(/\.html$/, '');
        item.url = url.href;
        return item;
      },
    }),
  ],

  adapter: cloudflare(),
});