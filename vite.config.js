import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // GitHub Pages처럼 하위 경로(/저장소이름/)에 올려도 동작하게
  server: { port: 5173, open: false },
});
