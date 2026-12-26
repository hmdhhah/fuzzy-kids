import SparkleAnimation from "./SparkleAnimation";
import styles from "./SparkleHeading.module.css";

export default function SparkleHeading({
  id,
  className,
}: {
  id: string;
  className: string;
}) {
  return (
    <h2 id={id} className={`${styles.heading} ${className}`}>
      <SparkleAnimation>
        Make it <span className={styles.highlight}>yours..</span>
      </SparkleAnimation>
    </h2>
  );
}
