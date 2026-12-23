import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * SEO files that depend on the deployed domain (VITE_SITE_URL):
 *  - index.html: canonical / og:url / og:image / twitter:image are kept only when the URL is set
 *  - sitemap.xml and robots.txt are generated at build time
 * Without VITE_SITE_URL nothing invalid (relative canonical, placeholder domain) is emitted.
 */
function seoPlugin(siteUrl) {
  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      return siteUrl
        ? html.replace(/__SITE_URL__/g, siteUrl).replace(/<!--\/?site-url-->/g, '')
        : html.replace(/[ \t]*<!--site-url-->[\s\S]*?<!--\/site-url-->\r?\n?/g, '');
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', 'Disallow: /admin', ...(siteUrl ? [`Sitemap: ${siteUrl}/sitemap.xml`] : [])].join('\n') + '\n';
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      if (siteUrl) {
        this.emitFile({
          type: 'asset', fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><priority>1.0</priority></url>\n</urlset>\n`,
        });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/+$/, '');
  // GitHub Pages project sites live under /<repo>/ ; user sites (<name>.github.io) and Vercel/Netlify use '/'.
  let base = env.VITE_BASE || '/';
  if (!base.startsWith('/')) base = `/${base}`;
  if (!base.endsWith('/')) base = `${base}/`;
  return {
    base,
    plugins: [react(), seoPlugin(siteUrl)],
    server: { port: 5173 },
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          // Split vendor code so the first paint stays small.
          manualChunks: { react: ['react', 'react-dom', 'react-router-dom'], motion: ['framer-motion'] },
        },
      },
    },
  };
});
