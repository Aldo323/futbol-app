'use client';

import { useState, useEffect } from 'react';

export default function ResultadosPage() {
    const [encuestas, setEncuestas] = useState([]);
    const [jugadores, setJugadores] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch('/api/encuesta').then(r => r.json()),
            fetch('/api/jugadores').then(r => r.json())
        ]).then(([enc, jug]) => {
            setEncuestas(enc);
            setJugadores(jug);
            setLoading(false);
        });
    }, []);

    if (loading) return <div className="loading">Cargando...</div>;

    // Players who haven't answered
    const answeredIds = new Set(encuestas.map(e => e.jugador_id));
    const pendingPlayers = jugadores.filter(j => !answeredIds.has(j.id));

    return (
        <div className="resultados-container">
            <h1>Resultados de Encuestas</h1>

            {encuestas.length === 0 ? (
                <div className="no-results">
                    Nadie ha contestado la encuesta todavia.
                </div>
            ) : (
                <div className="results-grid">
                    {encuestas.map(enc => (
                        <div key={enc.id} className="result-card">
                            <h3>{enc.nombre}</h3>
                            <div className="result-row">
                                <span className="result-label">Pierna</span>
                                <span className="result-value">{enc.pierna}</span>
                            </div>
                            <div className="result-row">
                                <span className="result-label">Velocidad</span>
                                <span className="result-value">{enc.velocidad}</span>
                            </div>
                            <div className="result-row">
                                <span className="result-label">Mejor virtud</span>
                                <span className="result-value">{enc.virtud}</span>
                            </div>
                            <div className="result-row">
                                <span className="result-label">Posicion favorita</span>
                                <span className="result-value">{enc.posicion_favorita}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {pendingPlayers.length > 0 && (
                <div className="pending-players">
                    <h3>Faltan por contestar ({pendingPlayers.length})</h3>
                    <div className="pending-list">
                        {pendingPlayers.map(j => (
                            <span key={j.id} className="pending-chip">{j.nombre}</span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
