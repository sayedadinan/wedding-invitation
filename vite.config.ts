import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { buildIcs, ICS_PATH } from './src/lib/calendar';

/** Serves a real .ics file (text/calendar) so iPhone/Outlook open their "Add to calendar" sheet. */
function calendarFile(): Plugin {
  return {
    name: 'wedding-calendar-file',
    configureServer(server) {
      server.middlewares.use(ICS_PATH, (_req, res) => {
        res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
        res.end(buildIcs());
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: ICS_PATH.slice(1), source: buildIcs() });
    },
  };
}

/** Link previews (WhatsApp etc.) need a full image address. Netlify sets URL during the build. */
function siteUrl(url: string): Plugin {
  return {
    name: 'wedding-site-url',
    transformIndexHtml: (html) => html.split('%SITE_URL%').join(url.replace(/\/$/, '')),
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), calendarFile(), siteUrl(loadEnv(mode, '.', 'URL').URL ?? '')],
}));
