import type { Dictionary } from "@/lib/i18n";
import { ArrowRight } from "./Icons";
import ParticleWordmark from "./ParticleWordmark";
import styles from "./Hero.module.css";

type Props = { dict: Dictionary };

export default function Hero({ dict }: Props) {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.ambient} aria-hidden="true">
        <span className={styles.ambientOne} />
        <span className={styles.ambientTwo} />
        <span className={styles.gridLines} />
        <span className={styles.starField} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.topline}>
          <span className={styles.availability}>
            <span className={styles.dot} /> {dict.hero.availability}
          </span>
          <span className={styles.locale}>{dict.hero.locale}</span>
        </div>

        <div className={styles.grid}>
          <div className={styles.lead}>
            <h1 className={styles.headline}>
              <span>{dict.hero.titleTop}</span>
              <span className={styles.emLine}><em>{dict.hero.titleEm}</em></span>
              <span>{dict.hero.titleBottom}</span>
            </h1>

            <p className={styles.intro}>{dict.hero.intro}</p>

            <div className={styles.actions}>
              <a href="#contact" className="btn">{dict.hero.primary} <ArrowRight size={16} /></a>
              <a href="#work" className="btn btn-ghost">{dict.hero.secondary}</a>
            </div>
          </div>

          <div className={styles.stageWrap}>
            <div className={styles.stage} aria-label="49 Digital particle wordmark">
              <span className={styles.glowBlue} aria-hidden="true" />
              <span className={styles.glowGold} aria-hidden="true" />
              <span className={styles.glowRose} aria-hidden="true" />

              <span className={`${styles.ring} ${styles.ringA}`} aria-hidden="true" />
              <span className={`${styles.ring} ${styles.ringB}`} aria-hidden="true" />
              <span className={`${styles.ring} ${styles.ringC}`} aria-hidden="true" />
              <span className={`${styles.orbitDot} ${styles.dotA}`} aria-hidden="true" />
              <span className={`${styles.orbitDot} ${styles.dotB}`} aria-hidden="true" />
              <span className={`${styles.orbitDot} ${styles.dotC}`} aria-hidden="true" />

              <ParticleWordmark />

              <span className={styles.scan} aria-hidden="true" />
              <span className={`${styles.corner} ${styles.cornerTL}`} aria-hidden="true" />
              <span className={`${styles.corner} ${styles.cornerTR}`} aria-hidden="true" />
              <span className={`${styles.corner} ${styles.cornerBL}`} aria-hidden="true" />
              <span className={`${styles.corner} ${styles.cornerBR}`} aria-hidden="true" />
              <span className={styles.readout} aria-hidden="true">
                <span><i /> PARTICLE FIELD</span>
                <span>196 / ACTIVE</span>
              </span>

              <span className={styles.stageTop} aria-hidden="true">Independent studio</span>
              <span className={styles.stageSide} aria-hidden="true">Est. 2026</span>
              <span className={styles.stageBottom} aria-hidden="true">
                <i /> ETHIOPIA &nbsp; · &nbsp; WORLDWIDE
              </span>
            </div>
          </div>
        </div>

        <div className={styles.stats}>
          {dict.stats.map((stat, i) => (
            <div key={stat.label} className={styles.stat}>
              <span className={styles.statIndex} aria-hidden="true">0{i + 1}</span>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
          <div className={styles.scrollHint} aria-hidden="true">
            <span>{dict.hero.scroll}</span>
            <span className={styles.scrollLine} />
          </div>
        </div>
      </div>
    </section>
  );
}
