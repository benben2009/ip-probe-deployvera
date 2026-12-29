const http = require('http');
const port = process.env.PORT || 8080;
function clientIp(req) {
  const h = req.headers;
  const fwd = h['x-forwarded-for'];
  if (fwd) return String(fwd).split(',')[0].trim();
  return h['cf-connecting-ip'] || h['x-real-ip'] || req.socket.remoteAddress || '';
}
const server = http.createServer((req, res) => {
  const ip = clientIp(req);
  if (req.url === '/health') { res.writeHead(200, {'Content-Type':'text/plain'}); return res.end('ok'); }
  if (req.url === '/api') { res.writeHead(200, {'Content-Type':'application/json'}); return res.end(JSON.stringify({ip: ip, userAgent: req.headers['user-agent'] || ''})); }
  res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
  res.end('<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>IP</title><style>body{font-family:system-ui,sans-serif;margin:40px;line-height:1.6}code{background:#f3f4f6;padding:2px 6px;border-radius:4px}</style></head><body><h1>IP Query</h1><p>Your IP: <code>' + ip + '</code></p><p>User-Agent: <code>' + (req.headers['user-agent'] || '') + '</code></p><p><a href="/api">/api</a></p></body></html>');
});
server.listen(port, '0.0.0.0', () => console.log('Listening on ' + port));
