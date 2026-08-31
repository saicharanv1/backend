let http = require("http");

let server = http.createServer((req, res) => {
  res.end("message from server");
});

server.listen(3000, () => {
  console.log("server running on port 3000");
});
