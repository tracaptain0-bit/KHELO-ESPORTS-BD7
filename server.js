const http = require('http');
const fs = require('fs');
const path = require('path');

// sudhu ei route gulo serve hobe
const pages = { '/': 'user.html', '/user.html': 'user.html', '/admin': 'admin.html', '/admin.html': 'admin.html' };

http.createServer((req, res) => {
  const url = req.url.split('?')[0].replace(/(.)\/$/, '$1');
  const file = Object.hasOwn(pages, url) && pages[url];
  if (!file) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
  fs.readFile(path.join(__dirname, file), (err, body) => {
    if (err) { res.writeHead(500); return res.end('File missing: ' + file); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    res.end(body);
  });
}).listen(process.env.PORT || 3000, '0.0.0.0', () => console.log('Server cholche'));
