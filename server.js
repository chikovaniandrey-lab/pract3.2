const http = require('http');

const PORT = 3000;

const products = [
  { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics' },
  { id: 2, name: 'Smartphone', price: 699.99, category: 'Electronics' },
  { id: 3, name: 'Headphones', price: 149.99, category: 'Accessories' },
  { id: 4, name: 'Keyboard', price: 79.99, category: 'Accessories' },
  { id: 5, name: 'Monitor', price: 449.99, category: 'Electronics' },
  { id: 6, name: 'Mouse', price: 29.99, category: 'Accessories' },
  { id: 7, name: 'Tablet', price: 549.99, category: 'Electronics' },
  { id: 8, name: 'Webcam', price: 89.99, category: 'Accessories' },
  { id: 9, name: 'Speaker', price: 199.99, category: 'Audio' },
  { id: 10, name: 'Charger', price: 19.99, category: 'Accessories' }
];

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/api/products') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(products));
  } else if (req.method === 'GET' && req.url.startsWith('/api/products/')) {
    const id = parseInt(req.url.split('/').pop());
    const product = products.find(p => p.id === id);
    if (product) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(product));
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Product not found' }));
    }
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
