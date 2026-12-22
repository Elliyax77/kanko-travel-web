import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

const localCmsMiddleware = () => ({
  name: 'kanko-local-cms-api',
  configureServer(server) {
    const dbPath = path.resolve(process.cwd(), '.cms-local-db.json');

    server.middlewares.use('/api/extract-trip', async (req, res, next) => {
      if (req.url && req.url !== '/' && !req.url.startsWith('/?')) return next();
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Cache-Control', 'no-store');
      if (req.method !== 'POST') {
        res.statusCode = 405;
        res.end(JSON.stringify({ error: 'METHOD_NOT_ALLOWED' }));
        return;
      }
      let raw = '';
      req.on('data', chunk => { raw += chunk; });
      req.on('end', async () => {
        try {
          req.body = JSON.parse(raw || '{}');
          const { default: extractHandler } = await import('./api/extract-trip.js');
          const mockRes = {
            statusCode: 200,
            setHeader: (k, v) => res.setHeader(k, v),
            status: (code) => {
              res.statusCode = code;
              return mockRes;
            },
            json: (data) => res.end(JSON.stringify(data)),
            end: (d) => res.end(d),
          };
          await extractHandler(req, mockRes);
        } catch (err) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'LOCAL_EXTRACT_ERROR', message: err.message }));
        }
      });
    });

    server.middlewares.use('/api/cms', (req, res, next) => {
      if (req.url && req.url !== '/' && !req.url.startsWith('/?')) return next();
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Cache-Control', 'no-store');

      if (req.method === 'GET') {
        const data = fs.existsSync(dbPath) ? JSON.parse(fs.readFileSync(dbPath, 'utf8')) : null;
        res.statusCode = 200;
        res.end(JSON.stringify({ configured: true, backend: 'local-dev-file', data }));
        return;
      }

      if (req.headers['x-admin-password'] !== (process.env.ADMIN_PASSWORD || 'kanko2026')) {
        res.statusCode = 401;
        res.end(JSON.stringify({ error: 'UNAUTHORIZED' }));
        return;
      }

      if (req.method === 'DELETE') {
        if (fs.existsSync(dbPath)) fs.unlinkSync(dbPath);
        res.statusCode = 200;
        res.end(JSON.stringify({ ok: true }));
        return;
      }

      if (req.method === 'POST') {
        let raw = '';
        req.on('data', chunk => { raw += chunk; });
        req.on('end', () => {
          try {
            const parsed = JSON.parse(raw || '{}');
            const payload = {
              agencyInfo: parsed.agencyInfo || {},
              heroSlides: Array.isArray(parsed.heroSlides) ? parsed.heroSlides : [],
              travelPackages: Array.isArray(parsed.travelPackages) ? parsed.travelPackages : [],
              nationalPackages: Array.isArray(parsed.nationalPackages) ? parsed.nationalPackages : [],
              cruisesList: Array.isArray(parsed.cruisesList) ? parsed.cruisesList : [],
              fullDaysList: Array.isArray(parsed.fullDaysList) ? parsed.fullDaysList : [],
              updatedAt: new Date().toISOString(),
            };
            fs.writeFileSync(dbPath, JSON.stringify(payload, null, 2), 'utf8');
            res.statusCode = 200;
            res.end(JSON.stringify({ ok: true, backend: 'local-dev-file', updatedAt: payload.updatedAt }));
          } catch (err) {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: 'INVALID_PAYLOAD', message: err.message }));
          }
        });
        return;
      }

      res.statusCode = 405;
      res.end(JSON.stringify({ error: 'METHOD_NOT_ALLOWED' }));
    });
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localCmsMiddleware()],
  server: {
    port: 3000,
    open: true
  }
});
