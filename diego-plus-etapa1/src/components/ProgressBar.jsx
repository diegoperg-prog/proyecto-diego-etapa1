// src/components/ProgressBar.jsx
import React from "react";
import { motion } from "framer-motion";

/**
 * Barra de progreso hacia el siguiente nivel.
 * Props:
 *  - current: puntos actuales dentro del nivel
 *  - target:  puntos necesarios para el siguiente nivel
 *  - level:   nivel actual
 *  - color:   color del nivel
 */
export default function ProgressBar({ current, target, level, color }) {
  const pct = Math.min(100, Math.round((current / target) * 100));

  return (
    <div className="progress-bar-wrap">
      <div className="progress-bar-meta">
        <span className="progress-bar-text">
          Progreso Nivel {level}
        </span>
        <span className="progress-bar-text" style={{ color }}>
          {current} / {target} pts
        </span>
      </div>

      <div className="progress-bar-track">
        {/* Relleno animado */}
        <motion.div
          className="progress-bar-fill"
          style={{ background: color }}
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
        />

        {/* Brillo deslizante */}
        {pct > 5 && (
          <motion.div
            className="progress-bar-shine"
            animate={{ x: ["-100%", "200%"] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut",
            }}
            style={{ width: `${Math.max(20, pct * 0.4)}%` }}
          />
        )}
      </div>

      <div className="progress-bar-pct" style={{ color }}>
        {pct}% → Nivel {level + 1}
      </div>
    </div>
  );
}
