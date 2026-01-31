import http from 'http';

let message = "Belum ada pesan";

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/message') {
    res.writeHead(200, {'content-type' : 'text/plain'});
    res.end(message);
  } else if (req.method === 'POST' && req.url === '/message') {
    let title = '';
    
    req.on('data', chunk => {
      title += chunk;
    });

    req.on('end', () => {
      message = title;
      res.writeHead(201, {'content-type' : 'text/plain'});
      res.end('Pesan berhasil disimpan');
    });
  } else if (req.method === 'PUT' && req.url === '/message') {
    let title = '';
    req.on('data', chunk => {
      title = chunk;
    });

    req.on('end', () => {
      message = title;
      res.writeHead(201, {'content-type' : 'text/plain'});
      res.end('Pesan diperbarui')
    });
  } else {
    res.writeHead(404, {'content-type': 'text/plain'});
    res.end('Endpoint tidak ditemukan');
  }
})

server.listen(3000, () => {
  console.log('Server jalan di http://localhost:3000');
})