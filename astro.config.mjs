import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Static site; only /api/chat runs on demand as a Vercel function.
export default defineConfig({
  site: 'https://lalit-rajput-three.vercel.app',
  output: 'static',
  adapter: vercel(),
});
