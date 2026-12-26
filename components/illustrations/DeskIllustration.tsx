import { useId } from "react";
import styles from "./ActivityIllustrations.module.css";

const mirrorGlass = "M76 29c18-1 32 13 33 34 1 20-11 35-30 37-18 1-32-13-33-33-1-21 12-37 30-38Z";

export default function DeskIllustration() {
  const reflectionId = useId();

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 200 156"
      fill="none"
      className={`${styles.illustration} ${styles.desk}`}
    >
      <defs>
        <clipPath id={reflectionId}>
          <path d={mirrorGlass} />
        </clipPath>
      </defs>
      <path d="M72 102h12l-1 19-11 1Z" fill="var(--rose)" />
      <path d="M59 119c7-3 30-3 38 0 4 2 7 5 6 8-1 4-48 5-50 1-1-3 1-7 6-9Z" fill="var(--beige)" />
      <path d="M58 125c10-2 31-2 40 0" stroke="var(--detail)" strokeWidth="1.1" />
      <path
        d="M75 20c24-1 42 17 43 43 1 25-16 45-39 46-24 2-42-16-43-41-2-26 15-46 39-48Z"
        fill="var(--blush)"
      />
      <path d="M44 46c3-8 9-14 16-18m5-2 4-1m24 78 5-3" stroke="var(--rose-ink)" strokeWidth="1.2" />
      <path d={mirrorGlass} fill="#f6e0d9" />
      <g clipPath={`url(#${reflectionId})`} stroke="none" fill="var(--paper)">
        <path d="m54 83 42-47 6 5-43 48Zm8 9 42-46 2 2-41 47Z" opacity=".78" />
        <path className={styles.reflection} d="m20 109 75-86 9 7-75 86Zm13 5 75-85 3 3-74 85Z" />
      </g>
      <path d={mirrorGlass} />
      <path d="M71 101c1-5 6-6 7-1 2-5 8-3 8 1-1 3-5 5-8 7-2-2-7-4-7-7Z" fill="var(--rose)" strokeWidth="1.15" />

      <path d="m131 102-8-39 4-9 6 7 8 38Z" fill="var(--beige)" />
      <path d="m123 63 4-9 6 7Z" fill="var(--paper)" />
      <path d="m125 59 2-5 3 4Z" fill="var(--outline)" stroke="none" />
      <path d="m151 101 6-31c1-4 10-3 10 0l-5 33Z" fill="var(--rose)" />
      <path d="m157 73 9 2" stroke="var(--rose-ink)" strokeWidth="1.25" />
      <path d="m140 101 1-38c0-4 8-4 8 0l1 38Z" fill="#d4b5c4" />
      <path d="m141 67 8-1" stroke="var(--detail)" strokeWidth="1.25" />
      <path d="M122 86c12 4 32 4 45-1l-5 39c-1 8-32 10-35 1Z" fill="var(--paper)" />
      <path d="M122 86c-1-4 4-5 5-5l1 4c9 2 22 2 29 0l1-4c5 0 10 1 9 4-1 6-44 8-45 1Z" fill="var(--beige)" />
      <path d="m130 97 3 24m25-26-2 24m-20 6c5 2 12 2 16 0" stroke="var(--detail)" strokeWidth="1.15" />
      <path d="M145 103c-1-5-6-3-5 0-4-1-6 3-2 5-3 3 0 6 3 4 1 5 6 4 7 0 4 1 6-3 2-5 2-4-2-6-5-4Z" fill="var(--blush)" strokeWidth="1.1" />
      <circle cx="144" cy="108" r="1.5" fill="var(--rose-ink)" stroke="none" />

      <g stroke="var(--rose-ink)" strokeWidth="1.15">
        <path className={styles.leftSparkle} d="M24 55c0 6 2 8 7 9-5 1-7 4-7 9-1-5-3-8-8-9 5-1 7-3 8-9Z" fill="var(--blush)" />
        <path className={styles.topSparkle} d="M119 22c1 4 3 6 7 6-4 1-6 3-6 7-1-4-3-6-7-7 4 0 6-2 6-6Z" fill="var(--paper)" />
        <path className={styles.rightSparkle} d="M149 37c1 5 3 8 8 9-5 1-7 4-8 9-1-5-4-8-8-9 4-1 7-4 8-9Z" fill="var(--beige)" />
      </g>
    </svg>
  );
}
