import type { Dictionary } from "@/lib/i18n";
import Reveal from "./Reveal";
import styles from "./About.module.css";

export default function About({ dict }: { dict: Dictionary }) {
  return (
    <section id="studio" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <Reveal className={styles.left}>
            <p className="eyebrow">{dict.about.eyebrow}</p>
            <h2 className="section-title">{dict.about.titleTop}<br /><em>{dict.about.titleEm}</em></h2>

            <div className={styles.body}>
              {dict.about.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>

            <div className={styles.signature}>
              <span className={styles.sigMark}>49</span>
              <div>
                <strong>Yeabsira Fasil</strong>
                <span>{dict.about.role}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className={styles.right}>
            <div className={styles.portrait}>
              <div className={styles.portraitInner}>
                <span className={styles.bigMark}>49</span>
                <span className={styles.portraitLabel}>{dict.about.portraitLabel}</span>
              </div>
              <span className={styles.cornerTop} />
              <span className={styles.cornerBottom} />
            </div>

            <div className={styles.facts}>
              {dict.stats.map((stat) => (
                <div key={stat.label} className={styles.fact}>
                  <span className={styles.factValue}>{stat.value}</span>
                  <span className={styles.factLabel}>{stat.label}</span>
                </div>
              ))}
            </div>

            <p className={styles.location}>{dict.about.location}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
