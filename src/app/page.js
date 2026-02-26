'use client';

import { useState, useEffect } from 'react';

const formations = {
    offensive: {
        name: "Ofensiva 1-2-1-3",
        positions: [
            {
                id: "POR", label: "POR", name: "Portero",
                x: 50, y: 90, isGoalkeeper: true,
                attack: "Sal rapido a cortar cuando el rival este mano a mano. Distribuye el balon con las manos hacia los defensas o lanza largo al mediocampista si hay espacio.",
                defend: "Cierra bien tu arco, no te quedes en medio: elige un palo. Comunica a tus defensas donde esta el peligro. Grita las marcas.",
                zone: "Tu zona es el area chica y grande. No salgas mas alla de la media cancha."
            },
            {
                id: "DFC-I", label: "DEF", name: "Defensa Izquierdo",
                x: 30, y: 74,
                attack: "Cuando tengamos el balon, abre a la banda izquierda para dar opcion de pase. Sube hasta medio campo si hay espacio pero no mas alla.",
                defend: "Marca al rival que este en tu zona. No te dejes regatear: mandalo a la banda. Si el balon esta del otro lado, cierra al centro para cubrir.",
                zone: "Desde tu area hasta la linea de medio campo. Banda izquierda y centro."
            },
            {
                id: "DFC-D", label: "DEF", name: "Defensa Derecho",
                x: 70, y: 74,
                attack: "Abre a la banda derecha para recibir del portero o mediocampista. Puedes subir hasta medio campo. Busca pase largo a los delanteros si ves hueco.",
                defend: "Pegate a tu rival, no le dejes recibir comodo. Si el balon viene por tu lado, presiona. Si esta lejos, cierra al centro con tu companero.",
                zone: "Desde tu area hasta la linea de medio campo. Banda derecha y centro."
            },
            {
                id: "MC", label: "MED", name: "Mediocampista Central",
                x: 50, y: 52,
                attack: "Eres el enlace. Recibe de los defensas y busca el pase filtrado a los 3 delanteros. Muevete para siempre dar opcion de pase. Si no hay pase adelante, manten la posesion.",
                defend: "Cuando perdamos el balon, regresa rapido a tapar el centro. Eres el primer filtro antes de la defensa. Presiona al rival que tenga el balon en medio campo.",
                zone: "De tu area hasta 3/4 de cancha rival. Eres el jugador que mas corre: cubre todo el centro."
            },
            {
                id: "DEL-I", label: "DEL", name: "Delantero Izquierdo",
                x: 25, y: 28,
                attack: "Pegado a la banda izquierda. Busca desbordar por velocidad y centrar. Si recibes de espaldas, apoyate con el mediocampista. Busca la diagonal al centro para rematar.",
                defend: "Cuando el rival saque, pegate a su defensa mas cercano. Si su defensa quiere pasar el balon, presiona para que se equivoque. No bajes mas alla del medio campo.",
                zone: "Desde medio campo hasta la porteria rival. Banda izquierda principalmente, con libertad de meterte al centro."
            },
            {
                id: "DEL-C", label: "DEL", name: "Delantero Centro",
                x: 50, y: 20,
                attack: "Eres la referencia ofensiva. Ocupa al defensa central rival. Pide el balon al pie o al espacio. Busca el gol siempre: remata todo lo que puedas.",
                defend: "Presiona al portero rival y al defensa que tenga el balon. Tu presion es clave para que el rival se equivoque. No gastes energia bajando mas alla de 3/4 de cancha.",
                zone: "Desde 3/4 de cancha hasta la porteria rival. Centro del campo."
            },
            {
                id: "DEL-D", label: "DEL", name: "Delantero Derecho",
                x: 75, y: 28,
                attack: "Pegado a la banda derecha. Desborda y centra, o recorta al centro para disparar. Busca el 1-2 con el mediocampista o delantero centro.",
                defend: "Pegate al defensa rival de tu lado. Presiona cuando tenga el balon para que no salga comodo. No bajes mas alla del medio campo.",
                zone: "Desde medio campo hasta la porteria rival. Banda derecha con libertad de meterte al centro."
            }
        ]
    },
    defensive: {
        name: "Defensiva 1-3-2-1",
        positions: [
            {
                id: "POR", label: "POR", name: "Portero",
                x: 50, y: 90, isGoalkeeper: true,
                attack: "Distribuye rapido hacia los defensas laterales para iniciar el ataque. Si ves al delantero solo, lanza largo.",
                defend: "Comunica todo el tiempo. Organiza tu linea de 3 defensas. Sal a cortar centros y pases filtrados. Achicha cuando sea mano a mano.",
                zone: "Area grande. Puedes salir hasta el borde del area si necesitas cortar un pase."
            },
            {
                id: "DFC-I", label: "DEF", name: "Defensa Izquierdo",
                x: 22, y: 72,
                attack: "Sube por la banda izquierda cuando tengamos el balon. Eres el que da amplitud. Lanza centros y busca el pase al mediocampista.",
                defend: "Cubre tu banda. No dejes que te superen por fuera. Si el ataque viene por el otro lado, cierra al centro formando linea con tus companeros.",
                zone: "Desde tu area hasta medio campo. Banda izquierda."
            },
            {
                id: "DFC-C", label: "DEF", name: "Defensa Central",
                x: 50, y: 76,
                attack: "Quedate atras dando seguridad. Distribuye el balon a los laterales o al mediocampista. Eres el ultimo hombre despues del portero.",
                defend: "Marca al delantero rival. No te dejes ganar la espalda. Organiza la linea defensiva. Si hay centro, gana el balon de cabeza.",
                zone: "Zona central defensiva. No subas mas alla de medio campo."
            },
            {
                id: "DFC-D", label: "DEF", name: "Defensa Derecho",
                x: 78, y: 72,
                attack: "Sube por la banda derecha para dar amplitud. Busca centros y combinaciones con el mediocampista derecho.",
                defend: "Cubre tu banda derecha. Cierra al centro cuando el ataque venga por el lado izquierdo. Manten la linea con el central y el izquierdo.",
                zone: "Desde tu area hasta medio campo. Banda derecha."
            },
            {
                id: "MC-I", label: "MED", name: "Mediocampista Izquierdo",
                x: 35, y: 48,
                attack: "Asociate con el defensa izquierdo para atacar por banda. Busca el pase al delantero o metete al area para rematar. Eres creativo: busca el ultimo pase.",
                defend: "Baja a ayudar a la defensa. Cubre el espacio entre el defensa izquierdo y el central. Presiona al rival en tu zona para que no avance.",
                zone: "Desde tu area hasta 3/4 de cancha. Centro-izquierda."
            },
            {
                id: "MC-D", label: "MED", name: "Mediocampista Derecho",
                x: 65, y: 48,
                attack: "Combina con el defensa derecho y busca desbordar. Filtra pases al delantero. Si ves espacio, llega al area a rematar.",
                defend: "Regresa a cubrir entre el defensa derecho y central. Cierra los espacios en el centro. Presiona al rival que reciba en tu zona.",
                zone: "Desde tu area hasta 3/4 de cancha. Centro-derecha."
            },
            {
                id: "DEL-C", label: "DEL", name: "Delantero Centro",
                x: 50, y: 22,
                attack: "Eres el unico delantero: aguanta el balon de espaldas y espera apoyo de los mediocampistas. Busca el gol. Si vienen 2 contra ti, descarga al medio que suba.",
                defend: "Presiona la salida del rival. No dejes que el portero o defensas saquen comodos. Tu presion es clave para robar arriba y hacer gol rapido.",
                zone: "Desde medio campo hasta la porteria rival. Muevete en todo el frente de ataque."
            }
        ]
    }
};

export default function Home() {
    const [currentFormation, setCurrentFormation] = useState('offensive');
    const [jugadores, setJugadores] = useState([]);
    const [modalPos, setModalPos] = useState(null);
    const [selectedPlayer, setSelectedPlayer] = useState('');

    useEffect(() => {
        fetch('/api/jugadores')
            .then(r => r.json())
            .then(setJugadores);
    }, []);

    const positions = formations[currentFormation].positions;

    function getAssignedPlayer(posId) {
        return jugadores.find(j => j.posicion_asignada === posId);
    }

    function openModal(pos) {
        const assigned = getAssignedPlayer(pos.id);
        setSelectedPlayer(assigned ? String(assigned.id) : '');
        setModalPos(pos);
    }

    async function assignPlayer(e) {
        const playerId = e.target.value;
        setSelectedPlayer(playerId);

        if (playerId) {
            const res = await fetch('/api/jugadores', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: Number(playerId), posicion_asignada: modalPos.id })
            });
            setJugadores(await res.json());
        } else {
            // Unassign current
            const assigned = getAssignedPlayer(modalPos.id);
            if (assigned) {
                const res = await fetch('/api/jugadores', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id: assigned.id, posicion_asignada: null })
                });
                setJugadores(await res.json());
            }
        }
    }

    return (
        <>
            <p className="page-title">Estrategia de juego</p>

            <div className="formation-selector">
                <button
                    className={`formation-btn ${currentFormation === 'offensive' ? 'active' : ''}`}
                    onClick={() => setCurrentFormation('offensive')}
                >
                    Ofensiva (1-2-1-3)
                </button>
                <button
                    className={`formation-btn ${currentFormation === 'defensive' ? 'active' : ''}`}
                    onClick={() => setCurrentFormation('defensive')}
                >
                    Defensiva (1-3-2-1)
                </button>
            </div>

            <div className="main-content">
                <div className="field-container">
                    <div className="field">
                        <div className="field-stripe" style={{ top: '0%' }} />
                        <div className="field-stripe" style={{ top: '40%' }} />
                        <div className="field-stripe" style={{ top: '80%' }} />
                        <div className="field-midline" />
                        <div className="center-circle" />
                        <div className="center-dot" />
                        <div className="penalty-area-top" />
                        <div className="goal-area-top" />
                        <div className="goal-top" />
                        <div className="penalty-area-bottom" />
                        <div className="goal-area-bottom" />
                        <div className="goal-bottom" />
                        <div className="attack-arrow">&#9650; Atacamos</div>

                        {positions.map(pos => {
                            const assigned = getAssignedPlayer(pos.id);
                            const displayName = assigned
                                ? assigned.nombre.split(' ').pop().substring(0, 6)
                                : pos.label;
                            return (
                                <div
                                    key={pos.id}
                                    className={`player-token ${pos.isGoalkeeper ? 'goalkeeper' : ''}`}
                                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                                    onClick={() => openModal(pos)}
                                >
                                    {displayName}
                                    <span className="token-label">{pos.name.split(' ').pop()}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="players-panel">
                    <h2>Plantilla</h2>
                    <div className="player-list-grid">
                        {jugadores.map(j => (
                            <div key={j.id} className="player-item">
                                <div className={`player-dot ${j.posicion_asignada ? 'assigned' : ''}`} />
                                <div>
                                    {j.nombre.split(' ')[0]} {j.nombre.split(' ').pop()[0]}.
                                    {j.posicion_asignada && (
                                        <div className="player-assigned-pos">
                                            {(() => {
                                                for (const f of Object.values(formations)) {
                                                    const found = f.positions.find(p => p.id === j.posicion_asignada);
                                                    if (found) return found.name;
                                                }
                                                return j.posicion_asignada;
                                            })()}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Modal */}
            {modalPos && (
                <div
                    className="modal-overlay active"
                    onClick={(e) => { if (e.target === e.currentTarget) setModalPos(null); }}
                >
                    <div className="modal">
                        <h2>{modalPos.name}</h2>
                        <div className="position-subtitle">
                            {formations[currentFormation].name} - {modalPos.label}
                        </div>

                        <div className="tactic-block">
                            <h3 className="attack">Cuando atacamos</h3>
                            <p>{modalPos.attack}</p>
                            <h3 className="defend">Cuando defendemos</h3>
                            <p>{modalPos.defend}</p>
                            <h3 className="zone">Zona de accion</h3>
                            <p>{modalPos.zone}</p>
                        </div>

                        <div className="assign-section">
                            <label>Asignar jugador a esta posicion:</label>
                            <select value={selectedPlayer} onChange={assignPlayer}>
                                <option value="">-- Sin asignar --</option>
                                {jugadores.map(j => (
                                    <option key={j.id} value={j.id}>{j.nombre}</option>
                                ))}
                            </select>
                        </div>

                        <button className="modal-close" onClick={() => setModalPos(null)}>
                            Cerrar
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
