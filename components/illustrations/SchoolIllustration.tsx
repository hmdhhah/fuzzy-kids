import styles from "./ActivityIllustrations.module.css";

export default function SchoolIllustration() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 200 156"
      fill="none"
      className={`${styles.illustration} ${styles.school}`}
    >
      <g className={styles.backpack}>
        <path
          d="M81 54c-1-7 3-15 11-17 9-2 17 4 17 13l-7 1c0-5-4-8-9-7-4 1-6 5-5 9Z"
          fill="var(--rose)"
        />
        <path d="M66 65c-11-3-20 9-21 22l-3 24c-1 8 5 11 13 10l9-10 7-43Z" fill="var(--beige)" />
        <path d="M135 64c13 0 20 13 20 27l2 23c0 6-7 9-14 6l-6-14-6-39Z" fill="var(--beige)" />
        <path d="M59 79c1-23 17-32 40-33 23-1 40 8 43 27l1 19-85 2Z" fill="var(--rose-ink)" />
        <g className={styles.schoolPencils}>
          <path d="m75 64-9-34 7-10 5 9 8 32Z" fill="var(--blush)" />
          <path d="m66 30 7-10 5 9Z" fill="var(--beige)" />
          <path d="m70 25 3-5 2 4Z" fill="var(--outline)" stroke="none" />
          <path d="m71 30 9 32" stroke="var(--rose-ink)" strokeWidth="1" />
          <path d="m93 65 3-36c0-4 10-4 10 0l-2 36Z" fill="#d4b5c4" />
          <path d="m96 34 10 1m-5 3-2 24" stroke="var(--detail)" strokeWidth="1.1" />
        </g>
        <g className={styles.schoolRuler}>
          <path d="m110 61 11-40c0-2 2-3 4-2l9 2c2 1 3 2 2 4l-12 41Z" fill="var(--beige)" />
          <path d="m125 26-2-1m1 6-4-1m2 6-3-1m2 6-4-1m2 6-2-1" strokeWidth="1.15" />
        </g>
        <path
          d="M59 76c5-13 22-20 43-19 22-1 38 6 42 19 4 12 5 28 4 40-1 9-10 14-21 15-21 3-43 1-60-2-11-2-17-7-17-16 0-13 3-27 9-37Z"
          fill="var(--blush)"
        />
        <path
          d="M58 86c6-13 21-19 43-19 19 0 34 5 42 16m-11-4 3 6"
          stroke="var(--rose-ink)"
          strokeWidth="1.35"
        />
        <path d="M75 95c11-3 33-4 48-1 5 1 7 4 7 9l-1 13c-1 5-5 8-11 8l-37-1c-8 0-12-4-12-10l1-12c0-3 2-5 5-6Z" fill="var(--paper)" />
        <path d="M70 102c12-2 38-3 59 0m-44 0-2 6" stroke="var(--detail)" strokeWidth="1.25" />
        <path d="M99 110c3-5 10-2 7 2-1 2-4 4-7 6-3-2-6-4-7-6-2-5 5-6 7-2Z" fill="var(--rose)" stroke="none" />
      </g>
      <path d="m51 51-4-4m1 11-6-2m106-18 4-5m0 12 5-2" stroke="var(--rose-ink)" strokeWidth="1.4" />
    </svg>
  );
}
