const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = 8080;
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  let reqPath = req.url === '/' ? '/index.html' : req.url;
  reqPath = reqPath.split('?')[0];
  const filePath = path.join(__dirname, reqPath);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 No encontrado');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

function getLocalIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

server.listen(PORT, '0.0.0.0', () => {
  const ip = getLocalIp();
  console.log('\n========================================================');
  console.log('   🍩 LA CASA DEL BUÑUELO (ENGATIVÁ CENTRO) ACTIVA 🍩');
  console.log('         Hogar y Tradición • Un Sabor, Mil Recuerdos');
  console.log('   Sectores: Villa Gladis • Villa Clavel • La Faena');
  console.log('========================================================\n');
  console.log(`📱 En tu celular (mismo Wi-Fi), abre:`);
  console.log(`   👉 http://${ip}:${PORT}\n`);
  console.log(`💻 En tu computador, puedes abrir:`);
  console.log(`   👉 http://localhost:${PORT}\n`);
  console.log('Presiona Ctrl + C para detener el servidor.');
  console.log('========================================================\n');
});
