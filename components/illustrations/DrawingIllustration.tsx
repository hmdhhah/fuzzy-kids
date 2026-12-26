import styles from "./ActivityIllustrations.module.css";

export default function DrawingIllustration() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 200 156"
      fill="none"
      className={`${styles.illustration} ${styles.drawing}`}
    >
      <path
        d="M39 65c15-22 49-34 80-26 22 5 42 19 45 38 2 12-7 23-17 23-9 1-12-6-20-7-10-1-17 7-16 16 0 8-4 16-16 20-19 6-46-4-58-19-10-12-8-31 2-45Zm64 26c-4-3-13-2-16 2-4 4 0 10 7 10 7 1 13-7 9-12Z"
        fill="var(--beige)"
        fillRule="evenodd"
      />
      <path
        d="M38 61c15-22 49-33 80-26 22 5 42 19 45 37 2 12-6 23-17 23-9 0-12-6-20-7-10-1-18 6-17 16 1 8-4 16-16 20-20 6-47-4-58-19-9-12-7-30 3-44Zm65 27c-4-3-13-2-16 2-4 4 0 10 7 10 7 1 13-7 9-12Z"
        fill="var(--paper)"
        fillRule="evenodd"
      />
      <path
        d="M103 88c-5-2-12 0-16 5M43 102c6 8 19 14 31 16m5 1 5 1"
        stroke="var(--detail)"
        strokeWidth="1.15"
      />
      <g stroke="var(--detail)" strokeWidth="1.1">
        <path d="M48 64c-7-5-15 5-11 12 3 6 14 2 15-4 1-4-2-6-4-8Z" fill="var(--blush)" />
        <path d="M67 46c-8 0-15 5-12 11 2 6 15 5 19-1 3-4 0-10-7-10Z" fill="var(--rose)" />
        <path d="M88 43c-5 3-5 9 0 11 6 4 17 1 17-5 0-6-11-9-17-6Z" fill="var(--beige)" />
        <path d="M45 87c-7 1-9 8-4 12 4 5 15 5 17-1 2-6-6-12-13-11Z" fill="#d4b5c4" />
        <path d="M65 103c-5 4 0 11 6 11 8 1 13-5 9-9-3-4-11-5-15-2Z" fill="#d6ceb4" />
      </g>
      <path d="M111 72c7-6 15-10 25-8-3 5-13 12-21 14-4 1-7-2-4-6Z" fill="var(--blush)" stroke="none" />
      <path d="M114 76c5-1 11-4 16-8" stroke="var(--rose-ink)" strokeWidth="1.15" />
      <g className={styles.paintbrush}>
        <path d="M128 63c12-14 27-31 37-39 4-3 6 0 3 4-9 12-23 29-34 40Z" fill="var(--rose)" />
        <path d="M131 60c1 3 3 5 6 6l-7 8-8-6Z" fill="var(--beige)" />
        <path d="M124 67c-6 1-8 4-10 8-1 3-2 6-5 8 9 1 18-3 21-10-1-2-3-4-6-6Z" fill="var(--outline)" />
        <path d="M113 77c3 1 6 2 10 1-4 4-9 5-14 5 2-2 3-4 4-6Z" fill="var(--rose)" stroke="none" />
      </g>
      <g stroke="none">
        <path className={styles.roseDrop} d="M114 53c1-2 2-4 4-5 0 2 1 4 0 6-1 3-5 2-4-1Z" fill="var(--rose)" />
        <path className={styles.beigeDrop} d="M141 83c2-1 5 0 6 2-2 1-5 2-7 1-2-1-1-3 1-3Z" fill="var(--detail)" />
        <path className={styles.pinkDrop} d="M153 53c2-2 6-3 7-2-1 2-3 4-5 5-2 0-3-1-2-3Z" fill="var(--blush)" />
      </g>
    </svg>
  );
}
