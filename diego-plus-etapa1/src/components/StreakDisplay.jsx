// src/components/StreakDisplay.jsx
import React from "react";
import { motion } from "framer-motion";

const DAY_LABELS = ["L", "M", "M", "J", "V", "S", "D"];

/**
 * Muestra el contador de racha y los 7 días de la semana.
 * Props:
 *  - streak:   número de días consecutivos
 *  - weekDays: array de 7 booleanos (lun–dom), true si se registró ese día
 *  - color:    color del nivel actual
 */
export default function StreakDisplay({ streak, weekDays, color }) {
  return (
    <div className="streak-wrap">
      {/* Contador de racha */}
      <div className="streak-counter">
        <motion.span
          key={streak}
          className="streak-number"
          initial={{ scale: 1.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300 }}
          style={{ color: streak > 0 ? "#FF9800" : "#555" }}
        >
          {streak > 0 ? "🔥" : "💤"} {streak}
        </motion.span>
        <span className="streak-label">
          {streak === 1 ? "día de racha" : streak === 0 ? "arrancá hoy" : "días seguidos"}
        </span>
      </div>

      {/* Puntos de la semana */}
      <div className="week-dots">
        {DAY_LABELS.map((d, i) => {
          const today = new Date().getDay();
          // Convertir: getDay() 0=Dom, nuestra semana 0=Lun
          const todayIndex = today === 0 ? 6 : today - 1;
          const isToday = i === todayIndex;

          return (
            <div key={i} className="week-dot-wrap">
              <motion.div
                className={`week-dot${weekDays[i] ? " active" : ""}${isToday ? " today" : ""}`}
                style={
                  weekDays[i]
                    ? { background: color, boxShadow: `0 0 6px ${color}88` }
                    : isToday
                    ? { borderColor: color + "66" }
                    : {}
                }
                initial={false}
                animate={weekDays[i] ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.3 }}
              />
              <span
                className="week-day-label"
                style={isToday ? { color, fontWeight: 700 } : {}}
              >
                {d}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
