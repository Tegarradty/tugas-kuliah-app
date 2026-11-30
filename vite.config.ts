import { defineConfig } from 'vite';

export default defineConfig({
  // Path relatif agar hasil build bisa ditaruh di subfolder mana pun,
  // misalnya https://pawpaw.click/tugas/
  base: './',
  build: {
    outDir: 'dist',
  },
});
