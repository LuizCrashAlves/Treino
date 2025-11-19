const { Client } = require("pg");

const client = new Client({
    host: "localhost",
    port: 5432,
    user: "tonico",  // Ajuste
    password: "Brocolis2",  // Ajuste
    database: "exercicios_db"  // Ajuste
});

// Dados de teste para inserir
const exercisesTest = [
    { exercise: "Flexão", countdown: "03"},
    { exercise: "Supino Reto", countdown: "03"},
    { exercise: "Supino Inclinado", countdown: "03"},
    { exercise: "Voador", countdown: "00"}
];

async function insertExercises() {
    try {
        await client.connect();
        console.log("Conectado ao PostgreSQL");

        for (const exercise of exercisesTest) {
            const query = "INSERT INTO exercises (exercise, countdown) VALUES ($1, $2)";
            await client.query(query, [exercise.exercise, exercise.countdown]);
            console.log(`Inserido: ${exercicio.nome}`);
        }

        console.log("Todos os exercícios de teste inseridos!");
    } catch (err) {
        console.error("Erro ao inserir:", err);
    } finally {
        await client.end();
        console.log("Conexão fechada");
    }
}

insertExercises();