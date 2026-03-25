"use client";

import { useState, useEffect } from "react";
import { db } from "./lib/firebase"; 
import { ref, onValue, push, set, update } from "firebase/database";

// TU MAZO DE MEDICINA (Añade lo que quieras aquí)
const MAZO_MEDICINA = [
  "Fémur", "Húmero", "Sartorio", "Célula de Schwann", 
  "Aspirina", "Dopamina", "Cerebelo", "Páncreas",
  "Atlas", "Axis", "Mitocondria", "Nervio Vago",
  "Ciclo de Krebs", "Esternocleidomastoideo", "Huesos del Carpo"
];

export default function Home() {
  const [jugadores, setJugadores] = useState<any[]>([]);
  const [unido, setUnido] = useState(false);
  const [miId, setMiId] = useState("");
  const [nombreLocal, setNombreLocal] = useState("");

  useEffect(() => {
    // Escuchar a los jugadores en tiempo real
    const jugadoresRef = ref(db, "partida/jugadores");
    const unsubscribe = onValue(jugadoresRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const lista = Object.keys(data).map((id) => ({
          id,
          ...data[id],
        }));
        setJugadores(lista);
      } else {
        setJugadores([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const unirseAlJuego = () => {
    const nombre = prompt("¿Cuál es tu nombre de doctor?") || "Invitado";
    const nuevoRef = push(ref(db, "partida/jugadores"));
    const id = nuevoRef.key || "";
    
    // Te unes con una carta en blanco al inicio
    set(nuevoRef, { 
      nombre, 
      carta: "???", // Estado inicial
      conectado: true 
    });
    
    setMiId(id); // Guarda tu ID para ocultarte tu propia carta
    setNombreLocal(nombre);
    setUnido(true);
  };

  const repartirCartas = () => {
    if (jugadores.length === 0) {
      alert("¡Necesitas al menos un médico sentado en la mesa!");
      return;
    }
    
    // Barajar carta central (para todos, sutilmente)
    const azarCentral = MAZO_MEDICINA[Math.floor(Math.random() * MAZO_MEDICINA.length)];
    set(ref(db, "partida/estado"), { 
      cartaCentral: azarCentral, 
      timestamp: Date.now() 
    });

    // Repartir cartas individuales (heads-up)
    jugadores.forEach((j) => {
      const azarIndividual = MAZO_MEDICINA[Math.floor(Math.random() * MAZO_MEDICINA.length)];
      update(ref(db, `partida/jugadores/${j.id}`), { carta: azarIndividual });
    });
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-between bg-zinc-950 p-4 font-sans overflow-hidden">
      
      {/* Fondo de Gradiente Profundo */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900/60 via-zinc-950 to-black opacity-90"></div>

      {/* HEADER */}
      <header className="relative z-10 text-center mt-8">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-widest text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
          MESA <span className="text-red-500">MEDIPHILS</span>
        </h1>
      </header>

      {/* AREA CENTRAL DE LA MESA */}
      <main className="relative z-10 flex flex-1 items-center justify-center w-full min-h-[600px]">
        
        {/* LA MESA CIRCULAR BLANCA (Limpia y central) */}
        <div className="absolute w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-full bg-white border-[16px] border-zinc-200 shadow-[0_0_100px_rgba(0,0,0,0.6)] flex items-center justify-center overflow-hidden">
            
            {/* Grabados sutiles en la mesa */}
            <div className="absolute top-8 left-8 text-zinc-300 text-6xl opacity-10 rotate-12">✚</div>
            <div className="absolute bottom-8 right-8 text-zinc-300 text-6xl opacity-10 -rotate-12">✚</div>

            {/* Texto central de la mesa */}
            <div className="text-center w-full p-4 animate-in fade-in duration-1000">
                <p className="text-[10px] text-zinc-900 font-bold uppercase tracking-[0.5em] mb-3 opacity-70">
                    Diagnóstico Activo
                </p>
                <p className="text-zinc-950 font-black text-4xl uppercase tracking-widest break-words leading-tight drop-shadow-[0_0_15px_rgba(0,0,0,0.2)] scale-in-center">
                    ATLAS
                </p>
                <div className="w-16 h-1 bg-zinc-900 mt-4 mx-auto"></div>
            </div>
        </div>

        {/* JUGADORES DISTRIBUIDOS EN CÍRCULO */}
        {jugadores.map((j, index) => {
          const total = jugadores.length;
          const radio = total > 4 ? 310 : 270; // Radio ajustado para que no se superpongan
          const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
          const x = Math.cos(angle) * radio;
          const y = Math.sin(angle) * radio;
          
          // Lógica de ocultar carta: Si el ID del jugador coincide con mi ID, oculta la respuesta
          const esMio = j.id === miId;

          return (
            <div 
              key={j.id} 
              style={{ transform: `translate(${x}px, ${y}px)` }} 
              className="absolute flex items-center justify-center transition-all duration-700 z-10"
            >
              
              {/* CONTENEDOR FLEX: Asiento (Izquierda) + Carta (Derecha) */}
              <div className="flex items-center gap-6 bg-zinc-950/40 p-3 rounded-2xl backdrop-blur-sm border border-zinc-800/50">
                
                {/* 1. EL ASIENTO Y EL JUGADOR */}
                <div className="flex flex-col items-center">
                  <div className="relative flex flex-col items-center justify-center w-14 h-14">
                    {/* Silla */}
                    <div className="absolute bottom-0 w-8 h-8 border-b-4 border-l-4 border-zinc-600 rounded-bl-md"></div>
                    {/* Stickman */}
                    <svg viewBox="0 0 24 24" className="w-10 h-10 stroke-zinc-100 fill-none stroke-2 relative z-10" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="7" r="3" className="fill-zinc-800" />
                      <line x1="12" y1="10" x2="12" y2="16" />
                      <polyline points="7 12 12 13 17 12" />
                      <polyline points="12 16 16 16 16 21" />
                    </svg>
                  </div>
                  {/* Nombre */}
                  <span className="mt-2 text-[10px] font-bold text-zinc-900 bg-white px-3 py-1 rounded-full uppercase border border-zinc-300 shadow-sm whitespace-nowrap">
                    {j.nombre}
                  </span>
                </div>

                {/* 2. LA CARTA (Al costado, con letras NEGRAS) */}
                <div className="w-20 h-28 bg-white rounded-lg border-2 border-red-500 flex flex-col items-center justify-center shadow-lg relative overflow-hidden group transform rotate-2">
                  <div className="absolute top-1 left-1 text-[10px] text-red-600 font-bold">✚</div>
                  <div className="absolute bottom-1 right-1 text-[10px] text-red-600 font-bold rotate-180">✚</div>
                  
                  <div className="text-center px-1">
                    {esMio ? (
                      // SI ES MI CARTA, MUESTRO SIGNO DE INTERROGACIÓN ROJO (Pulsando)
                      <span className="text-5xl font-black text-red-600 animate-pulse">?</span>
                    ) : (
                      // SI ES CARTA DE OTRO, MUESTRO LA RESPUESTA EN NEGRO
                      <span className="text-[11px] font-black text-zinc-950 uppercase leading-tight break-words">
                        {j.carta}
                      </span>
                    )}
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </main>

      {/* CONTROLES */}
      <footer className="relative z-10 mb-8 flex flex-col items-center w-full">
        {!unido ? (
          <button onClick={unirseAlJuego} className="h-16 w-72 bg-red-600 text-white font-black uppercase tracking-widest hover:bg-red-500 active:scale-95 transition-all rounded-full shadow-[0_0_20px_rgba(220,38,38,0.4)]">
            OCUPAR ASIENTO
          </button>
        ) : (
          <div className="flex flex-col items-center gap-4 bg-zinc-900/90 p-6 rounded-2xl border border-zinc-800 shadow-xl">
            <button 
              onClick={repartirCartas}
              className="h-14 w-64 bg-red-600 text-white font-black uppercase tracking-widest shadow-[0_0_15px_rgba(220,38,38,0.5)] hover:bg-red-500 active:scale-95 transition-all rounded-full"
            >
              BARAJAR CARTAS
            </button>
            <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">
              Conectado como: <span className="text-white">{nombreLocal}</span>
            </p>
          </div>
        )}
      </footer>
    </div>
  );
}
