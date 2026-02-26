import { NextResponse } from 'next/server';

function getDb() {
    const Database = require('better-sqlite3');
    const path = require('path');
    const dbPath = path.join(process.cwd(), 'futbol.db');
    const db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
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
    return db;
}

export async function GET(request) {
    const db = getDb();
    const { searchParams } = new URL(request.url);
    const jugadorId = searchParams.get('jugador_id');

    if (jugadorId) {
        const encuesta = db.prepare(`
            SELECT e.*, j.nombre
            FROM encuestas e
            JOIN jugadores j ON e.jugador_id = j.id
            WHERE e.jugador_id = ?
        `).get(jugadorId);
        return NextResponse.json(encuesta || null);
    }

    const encuestas = db.prepare(`
        SELECT e.*, j.nombre
        FROM encuestas e
        JOIN jugadores j ON e.jugador_id = j.id
        ORDER BY j.nombre
    `).all();
    return NextResponse.json(encuestas);
}

export async function POST(request) {
    const db = getDb();
    const body = await request.json();
    const { jugador_id, pierna, velocidad, virtud, posicion_favorita } = body;

    // Upsert: insert or replace
    db.prepare(`
        INSERT INTO encuestas (jugador_id, pierna, velocidad, virtud, posicion_favorita, created_at)
        VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
        ON CONFLICT(jugador_id) DO UPDATE SET
            pierna = excluded.pierna,
            velocidad = excluded.velocidad,
            virtud = excluded.virtud,
            posicion_favorita = excluded.posicion_favorita,
            created_at = CURRENT_TIMESTAMP
    `).run(jugador_id, pierna, velocidad, virtud, posicion_favorita);

    return NextResponse.json({ success: true });
}
