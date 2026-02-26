'use client';

import { useState, useEffect } from 'react';

const posiciones = [
    'Portero', 'Defensa Central', 'Defensa Izquierdo', 'Defensa Derecho',
    'Mediocampista Central', 'Mediocampista Izquierdo', 'Mediocampista Derecho',
    'Delantero Centro', 'Delantero Izquierdo', 'Delantero Derecho'
];

export default function EncuestaPage() {
    const [jugadores, setJugadores] = useState([]);
    const [jugadorId, setJugadorId] = useState('');
    const [pierna, setPierna] = useState('');
    const [velocidad, setVelocidad] = useState('');
    const [virtud, setVirtud] = useState('');
    const [posicionFavorita, setPosicionFavorita] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitted, setSubmitted] = useState(false);
    const [existingAnswer, setExistingAnswer] = useState(false);

    useEffect(() => {
        fetch('/api/jugadores')
            .then(r => r.json())
            .then(data => {
                setJugadores(data);
                setLoading(false);
            });
    }, []);

    // Load existing answers when player is selected
    useEffect(() => {
        if (!jugadorId) {
            setPierna('');
            setVelocidad('');
            setVirtud('');
            setPosicionFavorita('');
            setExistingAnswer(false);
            return;
        }
        fetch(`/api/encuesta?jugador_id=${jugadorId}`)
            .then(r => r.json())
            .then(data => {
                if (data) {
                    setPierna(data.pierna);
                    setVelocidad(data.velocidad);
                    setVirtud(data.virtud);
                    setPosicionFavorita(data.posicion_favorita);
                    setExistingAnswer(true);
                } else {
                    setPierna('');
                    setVelocidad('');
                    setVirtud('');
                    setPosicionFavorita('');
                    setExistingAnswer(false);
                }
            });
    }, [jugadorId]);

    async function handleSubmit(e) {
        e.preventDefault();
        if (!jugadorId || !pierna || !velocidad || !virtud || !posicionFavorita) return;

        await fetch('/api/encuesta', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jugador_id: Number(jugadorId),
                pierna,
                velocidad,
                virtud,
                posicion_favorita: posicionFavorita
            })
        });
        setSubmitted(true);
    }

    if (loading) return <div className="loading">Cargando...</div>;

    if (submitted) {
        return (
            <div className="encuesta-container">
                <div className="success-msg">
                    <p>Respuestas guardadas</p>
                    <span>Gracias por contestar la encuesta</span>
                </div>
                <button
                    className="submit-btn"
                    style={{ marginTop: '16px' }}
                    onClick={() => {
                        setSubmitted(false);
                        setJugadorId('');
                    }}
                >
                    Contestar con otro jugador
                </button>
            </div>
        );
    }

    const canSubmit = jugadorId && pierna && velocidad && virtud && posicionFavorita;

    return (
        <div className="encuesta-container">
            <h1>Encuesta de Jugador</h1>
            <p className="encuesta-subtitle">
                Contestala para que el DT sepa tus caracteristicas
            </p>

            <form onSubmit={handleSubmit}>
                {/* Player select */}
                <div className="form-group">
                    <label>¿Quien eres?</label>
                    <select value={jugadorId} onChange={(e) => setJugadorId(e.target.value)}>
                        <option value="">-- Selecciona tu nombre --</option>
                        {jugadores.map(j => (
                            <option key={j.id} value={j.id}>{j.nombre}</option>
                        ))}
                    </select>
                </div>

                {existingAnswer && (
                    <div style={{
                        padding: '8px 12px',
                        background: 'rgba(52, 152, 219, 0.15)',
                        borderRadius: '8px',
                        fontSize: '0.8rem',
                        color: '#3498db',
                        marginBottom: '16px'
                    }}>
                        Ya contestaste antes. Puedes actualizar tus respuestas.
                    </div>
                )}

                {/* Pierna */}
                <div className="form-group">
                    <label>¿Eres zurdo o derecho?</label>
                    <div className="radio-group">
                        {['Derecho', 'Zurdo', 'Ambidiestro'].map(opt => (
                            <div key={opt} className="radio-option">
                                <input
                                    type="radio"
                                    id={`pierna-${opt}`}
                                    name="pierna"
                                    value={opt}
                                    checked={pierna === opt}
                                    onChange={(e) => setPierna(e.target.value)}
                                />
                                <label htmlFor={`pierna-${opt}`}>{opt}</label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Velocidad */}
                <div className="form-group">
                    <label>¿Te consideras rapido o lento?</label>
                    <div className="radio-group">
                        {['Rapido', 'Normal', 'Lento'].map(opt => (
                            <div key={opt} className="radio-option">
                                <input
                                    type="radio"
                                    id={`vel-${opt}`}
                                    name="velocidad"
                                    value={opt}
                                    checked={velocidad === opt}
                                    onChange={(e) => setVelocidad(e.target.value)}
                                />
                                <label htmlFor={`vel-${opt}`}>{opt}</label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Virtud */}
                <div className="form-group">
                    <label>¿Cual es tu mejor virtud jugando futbol?</label>
                    <textarea
                        value={virtud}
                        onChange={(e) => setVirtud(e.target.value)}
                        placeholder="Ej: Soy bueno regateando, tengo buen disparo, soy fuerte en el 1v1..."
                        rows={3}
                    />
                </div>

                {/* Posicion favorita */}
                <div className="form-group">
                    <label>¿Cual es tu posicion favorita o natural?</label>
                    <select value={posicionFavorita} onChange={(e) => setPosicionFavorita(e.target.value)}>
                        <option value="">-- Selecciona --</option>
                        {posiciones.map(pos => (
                            <option key={pos} value={pos}>{pos}</option>
                        ))}
                    </select>
                </div>

                <button type="submit" className="submit-btn" disabled={!canSubmit}>
                    {existingAnswer ? 'Actualizar respuestas' : 'Enviar encuesta'}
                </button>
            </form>
        </div>
    );
}
