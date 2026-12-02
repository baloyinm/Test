import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://infinae-web-ruby.vercel.app',
  output: 'server',
  adapter: vercel(),
});
