import styles from "./AnnouncementTicker.module.css";

export default function AnnouncementTicker() {
  const messages = [
    "New at Fuzzy Kids",
    "Stationery Kits",
    "Cute Sharpeners",
    "Desk Mirrors",
  ];

  const message = messages.map((text, index) => (
    <span key={text}>
      {index > 0 && (
        <span className={styles.star} aria-hidden="true">
          ✦
        </span>
      )}
      {text}
    </span>
  ));

  return (
    <div className={styles.ticker}>
      <div className={styles.track}>
        <span className={styles.message}>{message}</span>
        <span className={styles.message} aria-hidden="true">
          {message}
        </span>
      </div>
    </div>
  );
}
