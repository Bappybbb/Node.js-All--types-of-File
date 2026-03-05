// import http from 'http';
// const server = http.createServer();

// const port = 1000;
// server.listen(port , ()=>console.log(`server is running on port ${port}`))









import http from 'http';

const server = http.createServer((req, res) => {
          res.writeHead(200, { "Content-Type": "text/plain" });
          res.end("Server is working!");
});

const port = 1000;
server.listen(port, () => {
          console.log(`server is running on port ${port}`);
});
