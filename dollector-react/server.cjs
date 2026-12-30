const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const DIST = path.join(__dirname, 'dist');
const PORT = 5173;
const PROFILE = path.join(process.env.LOCALAPPDATA, 'DollectorEdgeProfile');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

// Skrypt wstrzykiwany do strony: wysyła ping co 1.5s, żeby serwer wiedział, że okno żyje
const HEARTBEAT_SCRIPT = `
<script>
  setInterval(() => fetch('/__ping', { method: 'POST', keepalive: true }).catch(() => {}), 1500);
</script>
`;

let lastPing = Date.now();
let clientConnected = false;

const server = http.createServer((req, res) => {
  if (req.url === '/__ping') {
    lastPing = Date.now();
    clientConnected = true;
    res.writeHead(204);
    return res.end();
  }

  let reqPath = req.url.split('?')[0];
  let filePath = path.join(DIST, reqPath === '/' ? 'index.html' : reqPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST, 'index.html');
  }

  const ext = path.extname(filePath);
  if (ext === '.html') {
    let html = fs.readFileSync(filePath, 'utf8');
    html = html.replace('</body>', `${HEARTBEAT_SCRIPT}</body>`);
    res.writeHead(200, { 'Content-Type': MIME['.html'] });
    return res.end(html);
  }

  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  exec(`start "" msedge --user-data-dir="${PROFILE}" --app="http://127.0.0.1:${PORT}/"`);
});

// Jeśli okno zostało zamknięte (brak pingu przez 4 sekundy), wyłącz serwer
setInterval(() => {
  if (clientConnected && Date.now() - lastPing > 4000) {
    process.exit(0);
  }
}, 1000);
