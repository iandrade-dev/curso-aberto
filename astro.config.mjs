import { defineConfig } from 'astro/config';
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://iandrade-curso-aberto.vercel.app',
  vite: {
    plugins: [
      {
        name: 'piloto',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url === '/curso/piloto/') req.url = '/curso/piloto/index.html';
            next();
          });
        },
      },
    ],
  },
});
