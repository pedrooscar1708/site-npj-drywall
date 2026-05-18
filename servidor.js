// Servidor Node.js simples para visualizar o site localmente
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8000;
const HOST = 'localhost';

const server = http.createServer((req, res) => {
    // Limpar a URL
    let filePath = req.url === '/' ? '/index.html' : req.url;
    filePath = path.join(__dirname, filePath);

    // Verificar extensão e definir content-type
    const ext = path.extname(filePath);
    let contentType = 'text/html';

    switch(ext) {
        case '.css':
            contentType = 'text/css';
            break;
        case '.js':
            contentType = 'text/javascript';
            break;
        case '.jpg':
        case '.jpeg':
            contentType = 'image/jpeg';
            break;
        case '.png':
            contentType = 'image/png';
            break;
        case '.gif':
            contentType = 'image/gif';
            break;
    }

    // Ler e servir o arquivo
    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end('<h1>404 - Arquivo não encontrado</h1><p>' + filePath + '</p>');
        } else {
            res.writeHead(200, { 'Content-Type': contentType + '; charset=utf-8' });
            res.end(content);
        }
    });
});

server.listen(PORT, HOST, () => {
    console.log('');
    console.log('╔════════════════════════════════════════╗');
    console.log('║   Servidor NPJ Drywall Iniciado! 🚀    ║');
    console.log('╠════════════════════════════════════════╣');
    console.log('║  http://localhost:8000                 ║');
    console.log('║                                        ║');
    console.log('║  Pressione CTRL+C para encerrar        ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('');
});
