const http = require("http");
const fs = require("fs");
const path = require("path");
const PORT = process.env.PORT || 1337;

http.createServer((req, res) => {
    const filePath = path.join(__dirname, "../Pages/index.html");

    fs.readFile(filePath, (err, data) => {
        if(err) {
            res.writeHead(500, {"Content-Type":"text/plain"});
            return res.end("Erro ao carregar o arquivo HTML");
        };
        res.writeHead(200, {"Content-Type": "text/html"});
        res.end(data);//carrega o arquivo HTML na página
    })
    
}).listen(PORT, "0.0.0.0", () => {
    console.log(`Server rodando na porta ${PORT}`);
});