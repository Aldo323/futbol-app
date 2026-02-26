const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(process.cwd(), 'futbol.db');
const db = new Database(dbPath);

// Enable WAL mode for better concurrent reads
db.pragma('journal_mode = WAL');

// Create tables
db.exec(`
    CREATE TABLE IF NOT EXISTS jugadores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL UNIQUE,
        posicion_asignada TEXT DEFAULT NULL
    );

    CREATE TABLE IF NOT EXISTS encuestas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        jugador_id INTEGER NOT NULL UNIQUE,
        pierna TEXT NOT NULL,
        velocidad TEXT NOT NULL,
        virtud TEXT NOT NULL,
        posicion_favorita TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (jugador_id) REFERENCES jugadores(id)
    );
`);

// Seed players if table is empty
const count = db.prepare('SELECT COUNT(*) as count FROM jugadores').get();
if (count.count === 0) {
    const insert = db.prepare('INSERT INTO jugadores (nombre) VALUES (?)');
    const jugadores = [
        'Diego Ramirez', 'Alexis Solis', 'Irvin Rodriguez', 'Alexis Sanchez',
        'Oscar Amador', 'Alan Reyes', 'Saul Moreno', 'Nilson Tamez',
        'Oscar Alonso', 'Fernando Amador', 'Jair Cantu', 'Aldo Moreno'
    ];
    const insertMany = db.transaction((players) => {
        for (const name of players) insert.run(name);
    });
    insertMany(jugadores);
}

module.exports = db;
