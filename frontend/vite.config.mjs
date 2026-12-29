import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [{
    name: 'keep-module-order',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: html => html.replace(/<script (?![^>]*data-cfasync=)/g, '<script data-cfasync="false" '),
    },
  }],
});
