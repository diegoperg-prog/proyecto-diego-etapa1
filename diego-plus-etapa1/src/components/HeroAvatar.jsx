// src/components/HeroAvatar.jsx
import React from "react";
import { motion } from "framer-motion";

/**
 * HeroAvatar — Héroe de Diego+
 * Props:
 *  - level: número de nivel actual
 *  - color: color hex del nivel
 *  - name: nombre del nivel (accesibilidad)
 *  - energy: 0–100, afecta el brillo/animación del héroe
 */
export default function HeroAvatar({ level = 1, color = "#4CAF50", name = "", energy = 100 }) {
  // Ajustar apariencia según energía
  const energyRatio   = Math.max(0, Math.min(1, energy / 100));
  const auraOpacity   = (0.15 + energyRatio * 0.45) * [1, 1.06, 1.12, 1.18, 1.24, 1.3][Math.min(level - 1, 5)];
  const glowSize      = 40 + energyRatio * 44 + Math.min(level - 1, 5) * 6;
  const pulseDur      = 3.5 - energyRatio * 1.5;  // baja energía = pulso más lento
  const chestOpacity  = 0.4 + energyRatio * 0.6;
  const effectiveColor = energy < 25
    ? "#555"        // muy poca energía → gris
    : energy < 50
    ? "#888"        // energía baja → gris oscuro  
    : color;        // energía OK → color del nivel

  return (
    <div className="hero-wrap" aria-label={`Nivel ${level}: ${name} — Energía ${energy}%`}>
      {/* Halo de aura */}
      <motion.div
        className="hero-aura"
        animate={{ opacity: auraOpacity }}
        transition={{ duration: 0.8 }}
        style={{
          background: `radial-gradient(circle, ${effectiveColor}55 0%, transparent 65%)`,
          width:  glowSize * 3,
          height: glowSize * 3,
          filter: "blur(20px)",
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />

      {/* SVG del héroe */}
      <motion.svg
        width="140"
        height="160"
        viewBox="0 0 160 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hero-svg"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          filter: energy < 25
            ? "grayscale(0.8) brightness(0.6)"
            : energy < 50
            ? "grayscale(0.4) brightness(0.8)"
            : "none",
        }}
      >
        {/* Cuerpo */}
        <motion.path
          d="M80 170 C60 170, 42 160, 42 142 L42 120 C42 108, 54 98, 70 96 L90 96 C106 98, 118 108, 118 120 L118 142 C118 160, 100 170, 80 170 Z"
          fill="#1A1A1A"
          stroke={effectiveColor}
          strokeWidth="2"
          animate={{
            filter: `drop-shadow(0 0 ${8 + energyRatio * 10}px ${effectiveColor}88)`,
          }}
          transition={{ duration: 1 }}
        />

        {/* Cabeza */}
        <circle cx="80" cy="60" r="24" fill="#1A1A1A" stroke={effectiveColor} strokeWidth="2" />

        {/* Barba */}
        <path
          d="M60 70 C66 84, 94 84, 100 70 C98 86, 90 94, 80 94 C70 94, 62 86, 60 70 Z"
          fill="#0F0F0F"
        />

        {/* Lentes */}
        <rect x="60" y="55" rx="8" ry="8" width="22" height="16" fill="#111" stroke="#C7D2FE" strokeWidth="1.5" />
        <rect x="78" y="55" rx="8" ry="8" width="22" height="16" fill="#111" stroke="#C7D2FE" strokeWidth="1.5" />
        <line x1="82" y1="63" x2="78" y2="63" stroke="#C7D2FE" strokeWidth="1.2" />

        {/* Orbe de energía en el pecho */}
        <motion.circle
          cx="80"
          cy="112"
          r="10"
          fill={effectiveColor}
          animate={{
            opacity: [chestOpacity * 0.7, chestOpacity, chestOpacity * 0.7],
            scale:   [0.9, 1.08, 0.9],
          }}
          transition={{ duration: pulseDur, repeat: Infinity, ease: "easeInOut" }}
          style={{ filter: `drop-shadow(0 0 ${6 + energyRatio * 8}px ${effectiveColor})` }}
        />

        {/* Anillo de energía — nivel 3+ */}
        {level >= 3 && energy >= 30 && (
          <motion.circle
            cx="80"
            cy="112"
            r="26"
            stroke={effectiveColor}
            strokeWidth="1.5"
            fill="transparent"
            animate={{ rotate: 360, opacity: [0.25, 0.5, 0.25] }}
            transition={{ duration: 12 - Math.min(level, 5), repeat: Infinity, ease: "linear" }}
            style={{ filter: `drop-shadow(0 0 6px ${effectiveColor}44)` }}
          />
        )}

        {/* Segundo anillo — nivel 5+ */}
        {level >= 5 && energy >= 50 && (
          <motion.circle
            cx="80"
            cy="112"
            r="40"
            stroke={effectiveColor}
            strokeWidth="1"
            strokeDasharray="6 8"
            fill="transparent"
            animate={{ rotate: -360, opacity: [0.15, 0.3, 0.15] }}
            transition={{ duration: 16 - Math.min(level, 7), repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* Indicador de baja energía — animación de "agotado" */}
        {energy < 30 && (
          <motion.text
            x="80"
            y="28"
            textAnchor="middle"
            fontSize="14"
            animate={{ opacity: [0.4, 1, 0.4], y: [28, 24, 28] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            😴
          </motion.text>
        )}
      </motion.svg>
    </div>
  );
}
