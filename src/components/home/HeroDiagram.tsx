import { motion, useReducedMotion } from "framer-motion";

const nodes = [
  { label: "Web", x: 80, y: 70 },
  { label: "Data", x: 400, y: 70 },
  { label: "Cloud", x: 40, y: 260 },
  { label: "Security", x: 440, y: 260 },
  { label: "AI", x: 240, y: 400 },
];
const core = { x: 240, y: 215 };

/** The one deliberate motion moment: connections draw in once on load. */
export function HeroDiagram() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 480 460" role="img" aria-label="Diagram: a central platform connected to web, data, cloud, security and AI systems" className="w-full max-w-md">
      {nodes.map((n, i) => (
        <motion.line
          key={n.label}
          x1={core.x} y1={core.y} x2={n.x} y2={n.y}
          stroke="#1f5eff" strokeWidth={1.5} strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease: "easeOut" }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.g
          key={n.label}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 + i * 0.12, duration: 0.4 }}
        >
          <rect x={n.x - 46} y={n.y - 20} width={92} height={40} rx={8} fill="#fff" stroke="#dde3ec" />
          <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={14} fontWeight={500} fill="#0f1b2d" fontFamily="IBM Plex Sans, sans-serif">{n.label}</text>
        </motion.g>
      ))}
      <rect x={core.x - 62} y={core.y - 34} width={124} height={68} rx={12} fill="#0f1b2d" />
      <circle cx={core.x + 44} cy={core.y - 18} r={4} fill="#19c2a0" />
      <text x={core.x} y={core.y + 6} textAnchor="middle" fontSize={17} fontWeight={600} fill="#fff" fontFamily="Bricolage Grotesque Variable, sans-serif">Platform</text>
    </svg>
  );
}
