import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Settings, BarChart3, X, Zap } from "lucide-react";
import HeroAvatar from "./components/HeroAvatar";
import LevelUpEffect from "./components/LevelUpEffect";
import ProgressBar from "./components/ProgressBar";
import StreakDisplay from "./components/StreakDisplay";
import EquipmentPanel from "./components/EquipmentPanel";
import "./index.css";

// ─── Constantes ───────────────────────────────────────────────────────────────

const ACTIVITIES = [
  { id: "train",      label: "Entrené",           pts: 10, icon: "💪" },
  { id: "walk",       label: "Caminé 30min",       pts: 5,  icon: "🚶" },
  { id: "eat",        label: "Comí saludable",     pts: 5,  icon: "🥗" },
  { id: "sleep",      label: "Dormí 7h+",          pts: 5,  icon: "😴" },
  { id: "screen",     label: "Sin pantallas",      pts: 5,  icon: "📵" },
  { id: "meditate",   label: "Medité",             pts: 5,  icon: "🧘" },
  { id: "work",       label: "Tarea laboral",      pts: 10, icon: "💼" },
  { id: "learn",      label: "Aprendí algo",       pts: 5,  icon: "🧠" },
  { id: "water",      label: "Tomé agua",          pts: 5,  icon: "💧" },
  { id: "read",       label: "Leí 20min+",         pts: 5,  icon: "📖" },
  { id: "noalcohol",  label: "Sin alcohol/azúcar", pts: 10, icon: "🚫" },
  { id: "productive", label: "Productividad",      pts: 10, icon: "⚡" },
];

const LEVEL_NAMES = [
  "El llamado a la aventura",
  "Primeros pasos",
  "El camino de las pruebas",
  "Frente al abismo",
  "Salto de fe",
  "La gloria eterna",
  "Leyenda viviente",
  "Modo Dios",
];

export const LEVEL_COLORS = [
  "#4CAF50", // Nivel 1 — verde
  "#2196F3", // Nivel 2 — azul
  "#9C27B0", // Nivel 3 — violeta
  "#FF9800", // Nivel 4 — naranja
  "#F44336", // Nivel 5 — rojo
  "#FFD700", // Nivel 6 — dorado
  "#E91E63", // Nivel 7 — magenta
  "#00BCD4", // Nivel 8 — cyan
];

const MOTIVATIONAL = [
  "¡El héroe avanza! 🔥",
  "Otro día, otra victoria. ⚔️",
  "La disciplina vence al talento. 💎",
  "¡Geralt aprobaría! 🐺",
  "Neo estaría orgulloso. 🕶️",
  "¡Checkpoint desbloqueado! 💾",
  "Un gran hábito, un gran poder. 🦸",
  "¡Diego Prime en acción! ⚡",
  "La fuerza está con vos. ✨",
  "¡Modo bestia activado! 🦁",
  "Forjando la mejor versión. 🔨",
  "Cada punto cuenta, héroe. 🎯",
];

const getToday = () => new Date().toISOString().split("T")[0];
const getLevelTarget = (lvl) => 100 + (lvl - 1) * 50;

// ─── App principal ────────────────────────────────────────────────────────────

export default function App() {
  // Estado core
  const [dailyPoints, setDailyPoints]         = useState(0);
  const [levelProgress, setLevelProgress]     = useState(0);
  const [level, setLevel]                     = useState(1);
  const [energy, setEnergy]                   = useState(100);
  const [streak, setStreak]                   = useState(0);
  const [loggedDates, setLoggedDates]         = useState([]);
  const [completedToday, setCompletedToday]   = useState({});

  // Estado UI
  const [recentGain, setRecentGain]           = useState(null);
  const [gainKey, setGainKey]                 = useState(0);
  const [showLevelUp, setShowLevelUp]         = useState(false);
  const [showSettings, setShowSettings]       = useState(false);
  const [showProgress, setShowProgress]       = useState(false);
  const [motivation, setMotivation]           = useState("");
  const [initialized, setInitialized]         = useState(false);

  // ─── Carga inicial desde localStorage ────────────────────────────────────

  useEffect(() => {
    const load = (key, fallback, parser = (v) => v) => {
      try {
        const val = localStorage.getItem(key);
        return val !== null ? parser(val) : fallback;
      } catch {
        return fallback;
      }
    };

    const storedLevel         = load("dp_level", 1, Number);
    const storedLevelProgress = load("dp_levelProgress", 0, Number);
    const storedEnergy        = load("dp_energy", 100, Number);
    const storedStreak        = load("dp_streak", 0, Number);
    const storedLoggedDates   = load("dp_loggedDates", [], JSON.parse);
    const storedDailyPoints   = load("dp_dailyPoints", 0, Number);
    const storedCompleted     = load("dp_completedToday", {}, JSON.parse);
    const today               = getToday();
    const lastDate            = localStorage.getItem("dp_lastDate");

    let newEnergy  = storedEnergy;
    let newStreak  = storedStreak;
    let newDaily   = storedDailyPoints;
    let newCompleted = storedCompleted;

    if (lastDate !== today) {
      // Nuevo día: calcular penalización/bonus según días perdidos
      if (lastDate) {
        const daysDiff = Math.round(
          (new Date(today) - new Date(lastDate)) / (1000 * 60 * 60 * 24)
        );
        if (daysDiff === 1) {
          // Perfecto: volviste al día siguiente
          newEnergy = Math.min(100, storedEnergy + 5);
          newStreak = storedStreak + 1;
        } else if (daysDiff === 2) {
          // 1 día de gracia: racha no se rompe, pequeña pérdida de energía
          newEnergy = Math.max(20, storedEnergy - 15);
          // streak no incrementa ni resetea
        } else {
          // Más de 2 días: racha rota, penalización de energía
          newEnergy = Math.max(20, storedEnergy - 35);
          newStreak = 0;
        }
      }
      // Reset diario
      newDaily    = 0;
      newCompleted = {};
      localStorage.setItem("dp_lastDate", today);
    }

    setLevel(storedLevel);
    setLevelProgress(storedLevelProgress);
    setEnergy(newEnergy);
    setStreak(newStreak);
    setLoggedDates(storedLoggedDates);
    setDailyPoints(newDaily);
    setCompletedToday(newCompleted);
    setMotivation(MOTIVATIONAL[Math.floor(Math.random() * MOTIVATIONAL.length)]);
    setInitialized(true);
  }, []);

  // ─── Guardar en localStorage cuando cambia el estado ─────────────────────

  useEffect(() => {
    if (!initialized) return;
    localStorage.setItem("dp_level", String(level));
    localStorage.setItem("dp_levelProgress", String(levelProgress));
    localStorage.setItem("dp_energy", String(energy));
    localStorage.setItem("dp_streak", String(streak));
    localStorage.setItem("dp_loggedDates", JSON.stringify(loggedDates));
    localStorage.setItem("dp_dailyPoints", String(dailyPoints));
    localStorage.setItem("dp_completedToday", JSON.stringify(completedToday));
  }, [initialized, level, levelProgress, energy, streak, loggedDates, dailyPoints, completedToday]);

  // ─── Registrar actividad ──────────────────────────────────────────────────

  const addPoints = (activityId, pts) => {
    if (completedToday[activityId]) return;

    const today = getToday();

    // Marcar actividad como hecha hoy
    setCompletedToday((prev) => ({ ...prev, [activityId]: true }));

    // Puntos del día
    setDailyPoints((prev) => prev + pts);

    // Progreso de nivel + posible level up
    const currentTarget = getLevelTarget(level);
    setLevelProgress((prev) => {
      const newProg = prev + pts;
      if (newProg >= currentTarget) {
        // ¡Level Up!
        setLevel((l) => l + 1);
        setShowLevelUp(true);
        setTimeout(() => setShowLevelUp(false), 3000);
        return newProg - currentTarget; // carry-over
      }
      return newProg;
    });

    // Boost de energía al hacer una actividad
    setEnergy((prev) => Math.min(100, prev + 3));

    // Registrar fecha si es la primera actividad del día
    setLoggedDates((prev) =>
      prev.includes(today) ? prev : [...prev.slice(-29), today]
    );

    // Animación flotante de puntos
    setRecentGain(`+${pts}`);
    setGainKey((k) => k + 1);
    setTimeout(() => setRecentGain(null), 1100);
  };

  // ─── Valores derivados ────────────────────────────────────────────────────

  const levelColor  = LEVEL_COLORS[Math.min(level - 1, LEVEL_COLORS.length - 1)];
  const levelName   = LEVEL_NAMES[(level - 1) % LEVEL_NAMES.length];
  const levelTarget = getLevelTarget(level);

  // Días de la semana actual (Lun–Dom) marcados como activos
  const weekDates = (() => {
    const today = new Date();
    const dow   = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - (dow === 0 ? 6 : dow - 1));
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      return d.toISOString().split("T")[0];
    });
  })();
  const weekDays = weekDates.map((d) => loggedDates.includes(d));

  const totalCompleted = Object.values(completedToday).filter(Boolean).length;

  // ─── Reset completo ───────────────────────────────────────────────────────

  const handleReset = () => {
    if (window.confirm("¿Resetear todo el progreso? Esta acción no se puede deshacer.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  // ─── Render ───────────────────────────────────────────────────────────────

  if (!initialized) {
    return (
      <div className="app-container" style={{ justifyContent: "center", alignItems: "center" }}>
        <div className="loading-dot" />
      </div>
    );
  }

  return (
    <div className="app-container">

      {/* ── Racha + semana ── */}
      <StreakDisplay streak={streak} weekDays={weekDays} color={levelColor} />

      {/* ── Héroe ── */}
      <div className="hero-section">
        <HeroAvatar level={level} color={levelColor} name={levelName} energy={energy} />

        {/* Barra de energía */}
        <div className="energy-bar-wrap">
          <div className="energy-bar-header">
            <Zap size={11} style={{ color: levelColor }} />
            <span style={{ color: levelColor }}>Energía</span>
            <span style={{ color: levelColor, marginLeft: "auto" }}>{energy}%</span>
          </div>
          <div className="energy-bar-track">
            <motion.div
              className="energy-bar-fill"
              style={{ background: levelColor }}
              initial={false}
              animate={{ width: `${energy}%` }}
              transition={{ type: "spring", stiffness: 80, damping: 18 }}
            />
          </div>
        </div>

        {/* Nombre de nivel + motivación */}
        <div className="hero-labels">
          <h2 className="level-name" style={{ color: levelColor }}>
            Nivel {level} · {levelName}
          </h2>
          <p className="motivation-text">{motivation}</p>
        </div>
      </div>

      {/* ── Puntos del día ── */}
      <div className="points-display">
        <motion.span
          key={dailyPoints}
          className="points-number"
          style={{ color: levelColor }}
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 250 }}
        >
          {dailyPoints}
        </motion.span>
        <span className="points-label">
          puntos hoy · {totalCompleted}/{ACTIVITIES.length} hábitos
        </span>

        {/* Flotante de ganancia */}
        <AnimatePresence>
          {recentGain && (
            <motion.span
              key={gainKey}
              className="floating-gain"
              style={{ color: levelColor }}
              initial={{ opacity: 1, y: 0, x: "-50%" }}
              animate={{ opacity: 0, y: -50, x: "-50%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              {recentGain}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* ── Barra de progreso de nivel ── */}
      <ProgressBar
        current={levelProgress}
        target={levelTarget}
        level={level}
        color={levelColor}
      />

      {/* ── Panel de equipamiento ── */}
      <EquipmentPanel level={level} color={levelColor} />

      {/* ── Grid de hábitos ── */}
      <div className="habits-section">
        <div className="habits-grid">
          {ACTIVITIES.map((a) => {
            const done = !!completedToday[a.id];
            return (
              <motion.button
                key={a.id}
                onClick={() => addPoints(a.id, a.pts)}
                whileTap={done ? {} : { scale: 0.93 }}
                className={`habit-btn${done ? " done" : ""}`}
                style={
                  done
                    ? { borderColor: levelColor + "99", background: levelColor + "12" }
                    : {}
                }
                disabled={done}
              >
                <span className="habit-icon">{done ? "✅" : a.icon}</span>
                <span className="habit-label">{a.label}</span>
                <span
                  className="habit-pts"
                  style={{ color: done ? levelColor : "#4CAF50" }}
                >
                  {done ? "✓" : `+${a.pts}`}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* ── Botones inferiores ── */}
      <div className="bottom-buttons">
        <motion.button
          className="icon-btn"
          onClick={() => setShowSettings(true)}
          whileTap={{ scale: 0.88 }}
        >
          <Settings size={22} />
        </motion.button>
        <motion.button
          className="icon-btn"
          onClick={() => setShowProgress(true)}
          whileTap={{ scale: 0.88 }}
        >
          <BarChart3 size={22} />
        </motion.button>
      </div>

      {/* ── Modal: Ajustes ── */}
      <AnimatePresence>
        {showSettings && (
          <Modal title="⚙️ Ajustes" onClose={() => setShowSettings(false)}>
            <ul className="modal-list">
              <li>🔊 Sonido — <span className="badge">On</span></li>
              <li>📳 Vibración — <span className="badge">On</span></li>
              <li>⏰ Notificaciones — <span className="badge muted">Próximamente</span></li>
            </ul>
            <div className="danger-zone">
              <p className="danger-label">Zona peligrosa</p>
              <button className="danger-btn" onClick={handleReset}>
                🗑️ Resetear todo el progreso
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* ── Modal: Progreso ── */}
      <AnimatePresence>
        {showProgress && (
          <Modal title="📈 Mi Progreso" onClose={() => setShowProgress(false)}>
            <div className="stats-grid">
              <StatCard label="Nivel" value={level} color={levelColor} />
              <StatCard label="Racha" value={`${streak} 🔥`} color="#FF9800" />
              <StatCard label="Hoy" value={`${dailyPoints} pts`} color={levelColor} />
              <StatCard label="Energía" value={`${energy}%`} color={levelColor} />
            </div>
            <div className="week-summary">
              <p className="week-summary-title">Esta semana</p>
              <div className="week-dots-large">
                {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => (
                  <div key={i} className={`wdl${weekDays[i] ? " active" : ""}`}>
                    <div
                      className="wdl-dot"
                      style={weekDays[i] ? { background: levelColor } : {}}
                    />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="modal-note">Gráfico de evolución — próxima versión</p>
          </Modal>
        )}
      </AnimatePresence>

      {/* ── Level Up ── */}
      <LevelUpEffect visible={showLevelUp} level={level} color={levelColor} />
    </div>
  );
}

// ─── Componentes auxiliares ───────────────────────────────────────────────────

function Modal({ children, title, onClose }) {
  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-card"
        initial={{ scale: 0.88, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.88, y: 30 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </motion.div>
    </motion.div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div className="stat-card">
      <span className="stat-value" style={{ color }}>{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
