// Serves a folder the way GitHub Pages serves a project site: under /<repo>/, and 404.html
// (with status 404) for any missing path. Usage: node gh-pages-server.mjs <folder> <port> <repo>
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const [root, port, repo] = process.argv.slice(2);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.json': 'application/json' };
const top = path.resolve(root);
http.createServer((req, res) => {
   const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
   const prefix = `/${repo}/`;
   let file = null;
   if (url.startsWith(prefix)) {
      let rel = url.slice(prefix.length);
      if (rel === '' || rel.endsWith('/')) rel += 'index.html';
      const full = path.resolve(top, rel);
      if (full.startsWith(top) && fs.existsSync(full) && fs.statSync(full).isFile()) file = full;
   }
   if (!file) {
      res.writeHead(404, { 'content-type': types['.html'] });
      return res.end(fs.readFileSync(path.join(top, '404.html')));
   }
   res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
   res.end(fs.readFileSync(file));
}).listen(Number(port), () => console.log(`http://localhost:${port}/${repo}/ serving ${top}`));
