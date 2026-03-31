import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Optional: uncomment if using Vue or React islands
// import vue from '@astrojs/vue';
// import react from '@astrojs/react';

export default defineConfig({
  integrations: [
    tailwind({
      // Pass design tokens to Tailwind — uses config in tailwind.config.js
      applyBaseStyles: false,
    }),
    // vue(),
    // react(),
  ],

  // Output mode: 'static' for pure SSG (default), 'server' for SSR
  output: 'static',

  // Image optimization
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },

  // Build options
  build: {
    assets: '_assets', // deterministic asset path
  },

  // Vite config passthrough
  vite: {
    css: {
      preprocessorOptions: {
        // If using SCSS: add global imports here
      },
    },
    build: {
      rollupOptions: {
        output: {
          // Split Motion/GSAP into its own chunk to avoid blocking hero
          manualChunks: {
            motion: ['motion'],
          },
        },
      },
    },
  },
});
