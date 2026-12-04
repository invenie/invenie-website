const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const port = Number(process.env.PORT || 5173);
let portAttempts = 0;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
  catch { response.writeHead(400).end('Bad request'); return; }
  const requested = path.resolve(root, '.' + pathname.replace(/\\/g, '/'));
  if (requested !== root && !requested.startsWith(root + path.sep)) {
    response.writeHead(403).end('Forbidden'); return;
  }
  const file = pathname.endsWith('/') ? path.join(requested, 'index.html') : requested;
  fs.stat(file, (error, stat) => {
    if (error || !stat.isFile()) { response.writeHead(404).end('Not found'); return; }
    response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  });
});

server.on('error', error => {
  if (error.code === 'EADDRINUSE' && !process.env.PORT && portAttempts < 10) {
    portAttempts += 1;
    server.listen(port + portAttempts, '127.0.0.1');
    return;
  }
  console.error(`Could not start the Invenie preview: ${error.message}`);
  process.exitCode = 1;
});
server.on('listening', () => {
  console.log(`Invenie preview: http://127.0.0.1:${server.address().port}/`);
});
server.listen(port, '127.0.0.1');
