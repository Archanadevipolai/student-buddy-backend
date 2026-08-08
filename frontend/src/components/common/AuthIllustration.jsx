import { colors } from "../../styles/tokens";

/**
 * Abstract DSA/AI visual: a binary tree of nodes traced by a highlighted path,
 * framed by code braces. Drawn inline so it inherits the design tokens.
 */
export default function AuthIllustration({ className }) {
  const node = (x, y, filled) => (
    <circle
      key={`${x}-${y}`}
      cx={x}
      cy={y}
      r="13"
      fill={filled ? colors.coral[500] : colors.card}
      stroke={filled ? colors.coral[500] : colors.coral[300]}
      strokeWidth="2.5"
    />
  );

  return (
    <svg
      viewBox="0 0 360 320"
      role="img"
      aria-label="Abstract illustration of a traversal path through a binary tree"
      className={className}
    >
      <g stroke={colors.coral[200]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M180 70 L110 140" />
        <path d="M180 70 L250 140" />
        <path d="M110 140 L70 215" />
        <path d="M110 140 L150 215" />
        <path d="M250 140 L290 215" />
      </g>

      <g
        stroke={colors.coral[500]}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="0 1"
      >
        <path d="M180 70 L110 140 L150 215" fill="none" />
      </g>

      {node(180, 70, true)}
      {node(110, 140, true)}
      {node(250, 140, false)}
      {node(70, 215, false)}
      {node(150, 215, true)}
      {node(290, 215, false)}

      <g
        fill="none"
        stroke={colors.coral[400]}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      >
        <path d="M46 40 C26 40 26 70 16 82 C26 94 26 124 46 124" />
        <path d="M314 40 C334 40 334 70 344 82 C334 94 334 124 314 124" />
      </g>

      <g fill={colors.coral[400]} opacity="0.85">
        <path d="M300 250 l5 13 13 5 -13 5 -5 13 -5 -13 -13 -5 13 -5z" />
        <path d="M56 262 l3.5 9 9 3.5 -9 3.5 -3.5 9 -3.5 -9 -9 -3.5 9 -3.5z" />
      </g>

      <text
        x="180"
        y="292"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="15"
        fontWeight="600"
        fill={colors.ink.muted}
      >
        dfs(root) → O(n)
      </text>
    </svg>
  );
}
