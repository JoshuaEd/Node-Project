const http = require("http");

const server = http.createServer((request, response) => {
  if (request.url === "/") {
    response.end("Here wi goa");
  }

  if (request.url === "/about") {
    response.end("Here is our little history");
  }

  response.end(`
<h1>Oops!</h1>
<p>What you're looking for is not here...</p>
<a href="/">Home</a>
    `);
});

server.listen(5000);
