const http = require("http");
const fs = require("fs");
const path = require("path");
const { Client } = require("pg");

const client = new Client({
    host: "localhost",
    port: 5432,
    user: "tonico",  // Ajuste
    password: "Brocolis2",  // Ajuste
    database: "exercicios_db"  // Ajuste
});

client.connect((err) => {
    if (err) {
        console.error("Erro ao conectar ao banco:", err);
    } else {
        console.log("Conectado ao PostgreSQL");
    }
});

http.createServer((req, res) => {
    const filePath = path.join(__dirname, "../Pages/index.html"); //path to the page

    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.write("Desculpe o transtorno, estamos arrumando isso o mais breve possivel");
            res.end();
            return;
        } //error handling

        client.query("SELECT * FROM exercices", (err, result) => {
            if (err) {
                console.error("Erro na consulta", err);
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.write("a bosta do sql não funciona");
                res.end();
                return;
            };

            let exercisesHTML = "<ul>";
            result.rows.forEach(row => {
                exercisesHTML += `<li>${row.exercise} - ${row.countdown} </li>`;
            });
            exercisesHTML += "</ul>";
            // Substitui um marcador no HTML (veja abaixo)
            const htmlResponse = data.replace("{{EXERCICIOS}}", exercisesHTML);

            res.writeHead(200, { "Content-Type": "text/html" }); //Type of "res"
            res.write(data);
            res.end();
        });
    });
}).listen(1337);