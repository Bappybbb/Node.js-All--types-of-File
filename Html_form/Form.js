const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer((req, res) => {
          const parsedUrl = url.parse(req.url, true); // true => query object

          if (parsedUrl.pathname === '/') {
                    // Serve the form HTML
                    fs.readFile('Html_form/form.html', 'utf-8', (err, data) => {
                              if (err) {
                                        res.writeHead(500, { "Content-Type": "text/plain" });
                                        return res.end('Internal Server Error');
                              }
                              res.writeHead(200, { "Content-Type": "text/html" });
                              res.end(data);
                    });
          }
          else if (parsedUrl.pathname === '/submit') {
                    // Handle form submission
                    const name = parsedUrl.query.name || 'Unknown';
                    const email = parsedUrl.query.email || 'Unknown';

                    res.writeHead(200, { "Content-Type": "text/html" });
                    res.end(`<h1>Data submitted</h1><p>Name: ${name}</p><p>Email: ${email}</p>`);
          }
          else {
                    res.writeHead(404, { "Content-Type": "text/plain" });
                    res.end('Page Not Found');
          }

}).listen(7200, () => console.log("Server running at http://localhost:7200"));
