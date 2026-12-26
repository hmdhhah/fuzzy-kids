import type { CSSProperties, ReactNode } from "react";
import styles from "./SparkleAnimation.module.css";

const starShape = "M6 0C6.5 4 8 5.5 12 6C8 6.5 6.5 8 6 12C5.5 8 4 6.5 0 6C4 5.5 5.5 4 6 0Z";

const pinks = {
  blush: "#e88daa",
  rose: "#c75480",
  pastel: "#f3b0c9",
};

const sparkles: {
  size: number;
  color: keyof typeof pinks;
  position: [x: number, y: number];
  delay: number;
  resting?: boolean;
}[] = [
  { size: 5, color: "blush", position: [6, 32], delay: -1.9 },
  { size: 10, color: "rose", position: [14, 20], delay: -0.4, resting: true },
  { size: 5, color: "blush", position: [30, 10], delay: -2.1 },
  { size: 6, color: "pastel", position: [39, 24], delay: -0.9 },
  { size: 8, color: "rose", position: [49, 18], delay: -3.3 },
  { size: 5, color: "blush", position: [60, 8], delay: -4.4 },
  { size: 14, color: "pastel", position: [73, 11], delay: -1.3 },
  { size: 6, color: "blush", position: [81, 18], delay: -2.6 },
  { size: 6, color: "rose", position: [88, 23], delay: -3.8 },
  { size: 8, color: "blush", position: [98, 47], delay: -0.7, resting: true },
  { size: 5, color: "rose", position: [95, 64], delay: -3.5 },
  { size: 5, color: "rose", position: [2, 54], delay: -2.7, resting: true },
  { size: 5, color: "pastel", position: [9, 71], delay: -4 },
  { size: 6, color: "blush", position: [18, 79], delay: -1.6 },
  { size: 8, color: "rose", position: [26, 90], delay: -0.1 },
  { size: 11, color: "pastel", position: [37, 88], delay: -3 },
  { size: 6, color: "rose", position: [52, 77], delay: -4.8 },
  { size: 9, color: "blush", position: [68, 84], delay: -4.2, resting: true },
  { size: 6, color: "pastel", position: [78, 92], delay: -1.1 },
  { size: 6, color: "rose", position: [86, 77], delay: -2.4 },
  { size: 3, color: "blush", position: [36, 50], delay: -5 },
  { size: 4, color: "pastel", position: [53, 54], delay: -4.6 },
];

export default function SparkleAnimation({ children }: { children: ReactNode }) {
  return (
    <span className={styles.frame}>
      <span className={styles.label}>{children}</span>
      <span className={styles.field} aria-hidden="true">
        {sparkles.map(({ size, color, position: [x, y], delay, resting }) => (
          <svg
            key={`${x},${y}`}
            className={resting ? `${styles.sparkle} ${styles.resting}` : styles.sparkle}
            width={size}
            height={size}
            viewBox="0 0 12 12"
            focusable="false"
            style={{
              "--x": `${x}%`,
              "--y": `${y}%`,
              "--delay": `${delay}s`,
            } as CSSProperties}
          >
            <path d={starShape} fill={pinks[color]} />
          </svg>
        ))}
      </span>
    </span>
  );
}
