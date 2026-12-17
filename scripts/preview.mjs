// Serves the built site in out/ at http://localhost:4320/ai-version/,
// the same address shape as GitHub Pages, so links and files can be tested
// before deploying. Run `npm run build` first, then `npm run preview`.
// No packages needed: Node's own http module only.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const PORT = Number(process.env.PORT ?? 4320);
const BASE = '/ai-version';
const ROOT = resolve('out');

const TYPES = {
   '.html': 'text/html; charset=utf-8',
   '.css': 'text/css; charset=utf-8',
   '.js': 'text/javascript; charset=utf-8',
   '.json': 'application/json',
   '.txt': 'text/plain; charset=utf-8',
   '.xml': 'application/xml',
   '.svg': 'image/svg+xml',
   '.avif': 'image/avif',
   '.webp': 'image/webp',
   '.png': 'image/png',
   '.ico': 'image/x-icon',
   '.woff': 'font/woff',
   '.woff2': 'font/woff2',
};

/** Finds the file for a URL path: the file itself, or index.html in a folder. */
async function findFile(urlPath) {
   // normalize + the ROOT check stop "../" paths reaching files outside out/
   const filePath = normalize(join(ROOT, decodeURIComponent(urlPath)));
   if (!filePath.startsWith(ROOT)) return null;
   try {
      const info = await stat(filePath);
      if (info.isFile()) return filePath;
      if (info.isDirectory()) {
         const index = join(filePath, 'index.html');
         if ((await stat(index)).isFile()) return index;
      }
   } catch {
      // not found
   }
   return null;
}

const server = createServer(async (request, response) => {
   const url = new URL(request.url ?? '/', `http://localhost:${PORT}`);

   if (url.pathname === '/' || url.pathname === BASE) {
      response.writeHead(302, { Location: `${BASE}/` });
      response.end();
      return;
   }

   const inBase = url.pathname.startsWith(`${BASE}/`);
   const file = inBase ? await findFile(url.pathname.slice(BASE.length)) : null;
   // GitHub Pages also adds the slash to folder addresses
   if (file && file.endsWith('index.html') && !url.pathname.endsWith('/') && !url.pathname.endsWith('.html')) {
      response.writeHead(301, { Location: `${url.pathname}/` });
      response.end();
      return;
   }

   const target = file ?? join(ROOT, '404.html');
   const body = await readFile(target);
   response.writeHead(file ? 200 : 404, {
      'Content-Type': TYPES[extname(target)] ?? 'application/octet-stream',
   });
   response.end(body);
});

server.listen(PORT, () => {
   console.log(`Preview: http://localhost:${PORT}${BASE}/`);
});
