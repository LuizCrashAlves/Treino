const http = require("http");

http.createServer((req, res) => {
    res.writeHead(200, {
        "content-type" : "text/plain"
    });
    res.write("Está vivo!!!\n");
}).listen(1337);
