import styles from "./Marquee.module.css";

export default function Marquee({ words }: { words: readonly string[] }) {
  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <div className={styles.group} key={copy}>
            {words.map((word) => (
              <span key={`${copy}-${word}`} className={styles.item}>
                {word}
                <i className={styles.diamond} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
