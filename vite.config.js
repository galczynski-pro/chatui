import { defineConfig } from 'vite';

export default defineConfig({
  root: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: './index.html',
        workspace: './workspace.html',
        prompts: './prompts.html',
        chat: './chat.html'
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
});
