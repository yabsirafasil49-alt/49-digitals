import type { Dictionary } from "@/lib/i18n";
import Reveal from "./Reveal";
import styles from "./Process.module.css";

export default function Process({ dict }: { dict: Dictionary }) {
  return (
    <section id="process" className={`section light-section ${styles.section}`}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">{dict.process.eyebrow}</p>
          <div className={styles.top}>
            <h2 className="section-title">{dict.process.titleTop}<br /><em>{dict.process.titleEm}</em></h2>
            <p className="lede">{dict.process.lede}</p>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {dict.process.steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 90}>
              <article className={styles.step}>
                <div className={styles.stepTop}>
                  <span className={styles.number}>{step.number}</span>
                  <span className={styles.line} />
                </div>
                <h3 className={styles.title}>{step.title}</h3>
                <p className={styles.text}>{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className={styles.note}>
            <span className={styles.noteMark}>49</span>
            <p>{dict.process.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
