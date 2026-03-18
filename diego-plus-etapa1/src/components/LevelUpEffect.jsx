// src/components/LevelUpEffect.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PHRASES = [
  "¡Tu energía crece!", "Etapa superada", "¡El héroe despierta!",
  "Como salido de Kaer Morhen", "La fuerza está contigo", "¡Subiste de nivel!",
  "Has ganado un punto en sabiduría", "Geralt aprobaría tu constancia",
  "Que los midiclorianos te acompañen", "¡Diego+ assemble!",
  "Un gran poder conlleva grandes hábitos", "¡Checkpoint desbloqueado!",
  "Game saved. Keep playing.", "¡Has cruzado el umbral!",
  "El fuego interior arde más fuerte.", "Tu leyenda acaba de subir de nivel.",
  "Nuevo perk: autodisciplina", "¡Nivel desbloqueado: Ultra Instinto Productivo!",
  "Gandalf sonríe desde su torre.", "Neo estaría orgulloso.",
  "Tu ki se dispara por los cielos.", "Aura dorada: máxima sincronía.",
  "El héroe interior sonríe.", "Hoy subiste de nivel en humanidad.",
  "Nadie puede detener a Diego Prime!", "Modo leyenda: activado.",
  "Pip-Boy actualizado: versión Diego+.", "Geralt te haría un gesto de respeto.",
  "Balance logrado. Código estable.", "Recompensa desbloqueada: más determinación.",
  "Tu historia se escribe con pasos firmes.", "Has dominado una nueva habilidad.",
  "¡Incluso Yennefer sonreiría por esto!", "Tu aura se expande.",
  "Superaste tu propio límite.", "¡La galaxia entera aplaude tu progreso!",
  "Forjaste tu voluntad en acero.", "¡Has alcanzado el siguiente plano!",
];

/**
 * Props:
 *  - visible: boolean que activa el efecto
 *  - level:   nuevo nivel alcanzado
 *  - color:   color del nivel
 */
export default function LevelUpEffect({ visible, level = 1, color = "#FFD700" }) {
  const [phrase, setPhrase] = useState("");

  useEffect(() => {
    if (visible) {
      setPhrase(PHRASES[Math.floor(Math.random() * PHRASES.length)]);
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="levelup-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Halo expansivo */}
          <motion.div
            className="levelup-halo"
            style={{ background: `radial-gradient(circle, ${color}33 0%, transparent 70%)` }}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 3, opacity: [0, 0.8, 0] }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />

          {/* Contenido central */}
          <motion.div
            className="levelup-content"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
          >
            <motion.h1
              className="levelup-title"
              style={{ color }}
              animate={{ textShadow: [
                `0 0 10px ${color}66`,
                `0 0 40px ${color}cc`,
                `0 0 10px ${color}66`,
              ]}}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              ✨ LEVEL UP ✨
            </motion.h1>

            <div className="levelup-badge" style={{ borderColor: color + "88" }}>
              <span className="levelup-level-num" style={{ color }}>
                Nivel {level}
              </span>
            </div>

            <p className="levelup-phrase">{phrase}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
