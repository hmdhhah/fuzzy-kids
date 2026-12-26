import styles from "./ActivityIllustrations.module.css";

export default function WritingIllustration() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 200 156"
      fill="none"
      className={`${styles.illustration} ${styles.writing}`}
    >
      <path
        d="M29 53c23-2 47 3 70 13 19-10 42-14 68-13l9 64c-24-2-48 4-68 15-26-12-51-16-79-14z"
        fill="var(--rose)"
      />
      <path
        d="M33 51c25-3 45 4 65 14 19-10 39-16 66-13l8 61c-24 0-45 5-65 15-24-11-47-15-75-14z"
        fill="var(--beige)"
      />
      <path
        d="M108 124c-22-11-44-16-74-15l4-64c24-1 42 5 60 19z"
        fill="var(--paper)"
      />
      <path
        d="M98 64c17-10 37-15 63-16l8 60c-26 1-44 5-61 16z"
        fill="var(--paper)"
      />
      <path d="M98 64c2 19 6 42 10 60" stroke="var(--detail)" />
      <path
        d="M45 65c16 0 33 4 45 10m-46 1c16 0 30 4 48 11m-48 0c16 1 34 6 49 12m-49 0c16 0 33 6 50 13"
        stroke="var(--detail)"
        strokeWidth="1"
        opacity=".5"
      />
      <path
        d="M54 50c4 0 8 1 12 2l-1 18-5-5-6 3z"
        fill="var(--blush)"
        strokeWidth="1.25"
      />
      <path
        d="M112 76c3-2 7-3 10-3 3 0 4 1 6 0s2-4 5-4c3-1 4 1 6 0l5-1"
        pathLength="1"
        stroke="var(--rose-ink)"
        className={styles.firstLine}
      />
      <path
        d="M115 88c3-3 6-3 8-3 3 0 4 1 6 0 3-2 4-2 6-2s3 1 5 0l6-3"
        pathLength="1"
        stroke="var(--rose-ink)"
        className={styles.secondLine}
      />
      <g className={styles.writingPencil}>
        <path d="m112 76 4-12 7 6z" fill="var(--beige)" />
        <path d="m112 76 2-5 3 2z" fill="var(--outline)" stroke="none" />
        <path
          d="m116 64 31-36c3 1 5 3 7 6l-31 36z"
          fill="var(--blush)"
        />
        <path d="m120 67 30-36" stroke="var(--rose-ink)" strokeWidth="1" />
        <path d="m147 28 4-5c2-2 9 4 7 6l-4 5z" fill="var(--rose)" />
        <path d="m145 31 3-4 7 6-3 4z" fill="var(--beige)" />
      </g>
      <path d="m22 44 5 3m-1-11 4 5" stroke="var(--rose-ink)" strokeWidth="1.4" />
    </svg>
  );
}
