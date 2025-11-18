const http = require("http");
const fs = require("fs");
const path = require("path");

http.createServer((req, res) => {
    const filePath = path.join(__dirname, "../Pages/index.html"); //path to the page

    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.write("Desculpe o transtorno, estamos arrumando isso o mais breve possivel");
            res.end();
            return;
        } //error handling

        res.writeHead(200, { "Content-Type": "text/html" }); //Type of "res"
        res.write(data);
        res.end();
    });
}).listen(1337);