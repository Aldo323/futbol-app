import { NextResponse } from 'next/server';

function getDb() {
    const Database = require('better-sqlite3');
    const path = require('path');
    const dbPath = path.join(process.cwd(), 'futbol.db');
    const db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
    // Ensure tables exist
    db.exec(`
        CREATE TABLE IF NOT EXISTS jugadores (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL UNIQUE,
            posicion_asignada TEXT DEFAULT NULL
        );
    `);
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
    return db;
}

export async function GET() {
    const db = getDb();
    const jugadores = db.prepare('SELECT * FROM jugadores ORDER BY id').all();
    return NextResponse.json(jugadores);
}

export async function POST(request) {
    const db = getDb();
    const body = await request.json();
    const { id, posicion_asignada } = body;

    // Clear this position from other players first
    if (posicion_asignada) {
        db.prepare('UPDATE jugadores SET posicion_asignada = NULL WHERE posicion_asignada = ?').run(posicion_asignada);
    }

    // Assign position to this player
    db.prepare('UPDATE jugadores SET posicion_asignada = ? WHERE id = ?').run(posicion_asignada || null, id);

    const jugadores = db.prepare('SELECT * FROM jugadores ORDER BY id').all();
    return NextResponse.json(jugadores);
}
