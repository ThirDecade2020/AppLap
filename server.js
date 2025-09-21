const http = require('http');
    const url = require('url');
    const fs = require('fs');

    // In-memory storage for favorite colors
    let favoriteColors = {};

    const server = http.createServer((req, res) => {
      const parsedUrl = url.parse(req.url, true);
      const pathname = parsedUrl.pathname;

      if (pathname === '/') {
        // Serve the index.html file
        fs.readFile('public/index.html', 'utf8', (err, data) => {
          if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Internal Server Error');
            return;
          }
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(data);
        });
      } else if (pathname === '/api/submit-color') {
        // Handle POST request to submit a favorite color
        let body = '';
        req.on('data', chunk => {
          body += chunk.toString();
        });
        req.on('end', () => {
          try {
            const colorData = JSON.parse(body);
            const color = colorData.color;
            if (color) {
              favoriteColors[color] = (favoriteColors[color] || 0) + 1;
              res.writeHead(200, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ message: 'Color submitted successfully' }));
            } else {
              res.writeHead(400, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: 'Invalid color data' }));
            }
          } catch (error) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid JSON format' }));
          }
        });
      } else if (pathname === '/api/leaderboard') {
        // Handle GET request to get the leaderboard
        const colorsArray = Object.entries(favoriteColors)
          .map(([color, count]) => ({ color, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 10);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(colorsArray));
      } else {
        // Serve static files from the public directory
        fs.readFile(`public${pathname}`, (err, data) => {
          if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('Not Found');
            return;
          }
          const ext = pathname.split('.').pop();
          let contentType = 'application/octet-stream';
          switch (ext) {
            case 'html':
              contentType = 'text/html';
              break;
            case 'css':
              contentType = 'text/css';
              break;
            case 'js':
              contentType = 'application/javascript';
              break;
          }
          res.writeHead(200, { 'Content-Type': contentType });
          res.end(data);
        });
      }
    });

    server.listen(5000, () => {
      console.log('Server is running on http://localhost:5000');
    });

