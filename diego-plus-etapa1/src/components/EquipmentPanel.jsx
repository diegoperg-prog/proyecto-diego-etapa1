// src/components/EquipmentPanel.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Panel de equipamiento del héroe.
 * Cada ítem se desbloquea al alcanzar cierto nivel.
 * En Etapa 1 son placeholders visuales.
 * En Etapas futuras se reemplazarán por arte SVG personalizado.
 *
 * Props:
 *  - level: nivel actual del héroe
 *  - color: color del nivel
 */

const EQUIPMENT = [
  {
    id: "weapon",
    slot: "Arma",
    icon: "⚔️",
    lockedIcon: "🔒",
    unlockLevel: 2,
    name: "Espada del Aprendiz",
    description: "Forjada en determinación. Tu primera victoria.",
  },
  {
    id: "shield",
    slot: "Escudo",
    icon: "🛡️",
    lockedIcon: "🔒",
    unlockLevel: 3,
    name: "Escudo de Disciplina",
    description: "Cada hábito cumplido refuerza su acero.",
  },
  {
    id: "armor",
    slot: "Armadura",
    icon: "🦺",
    lockedIcon: "🔒",
    unlockLevel: 5,
    name: "Armadura del Hábito",
    description: "La constancia te hace invencible.",
  },
  {
    id: "helmet",
    slot: "Casco",
    icon: "👑",
    lockedIcon: "🔒",
    unlockLevel: 8,
    name: "Corona del Maestro",
    description: "Reservada para los que nunca se rinden.",
  },
];

export default function EquipmentPanel({ level, color }) {
  const [tooltip, setTooltip] = useState(null);

  return (
    <div className="equipment-wrap">
      <p className="equipment-title">Arsenal</p>
      <div className="equipment-slots">
        {EQUIPMENT.map((item) => {
          const unlocked = level >= item.unlockLevel;
          return (
            <div key={item.id} className="equipment-slot-wrap">
              <motion.button
                className={`equipment-slot${unlocked ? " unlocked" : " locked"}`}
                style={
                  unlocked
                    ? { borderColor: color + "88", boxShadow: `0 0 10px ${color}33` }
                    : {}
                }
                whileTap={{ scale: 0.9 }}
                onClick={() =>
                  setTooltip(tooltip === item.id ? null : item.id)
                }
              >
                <span className="equipment-icon">
                  {unlocked ? item.icon : item.lockedIcon}
                </span>
                {unlocked && (
                  <motion.div
                    className="equipment-glow"
                    style={{ background: color + "22" }}
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  />
                )}
              </motion.button>
              <span
                className="equipment-slot-label"
                style={unlocked ? { color } : {}}
              >
                {unlocked ? item.slot : `Nv.${item.unlockLevel}`}
              </span>

              {/* Tooltip */}
              <AnimatePresence>
                {tooltip === item.id && (
                  <motion.div
                    className="equipment-tooltip"
                    initial={{ opacity: 0, y: 6, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.9 }}
                    transition={{ duration: 0.18 }}
                  >
                    {unlocked ? (
                      <>
                        <p className="tooltip-name" style={{ color }}>{item.name}</p>
                        <p className="tooltip-desc">{item.description}</p>
                      </>
                    ) : (
                      <>
                        <p className="tooltip-name">🔒 {item.slot}</p>
                        <p className="tooltip-desc">Se desbloquea en Nivel {item.unlockLevel}</p>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
