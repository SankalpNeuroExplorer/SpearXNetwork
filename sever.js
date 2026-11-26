
const http = require("http");

const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Spear X Network</title>
      </head>
      <body style="background:#050812;color:#00bfff;font-family:Arial;text-align:center;padding:50px">
        <h1>SPEAR X NETWORK</h1>
        <h2>SERVER ONLINE</h2>
        <p>Spear X Network API is running.</p>
      </body>
      </html>
    `);
  } else if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      status: "online",
      network: "Spear X",
      version: "1.0"
    }));
  } else {
    res.writeHead(404);
    res.end("Not found");
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`SPEAR X NETWORK running on port ${PORT}`);
});
