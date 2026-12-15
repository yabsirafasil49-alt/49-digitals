import type { CSSProperties } from "react";
import type { Dictionary } from "@/lib/i18n";
import { ArrowUpRight } from "./Icons";
import Reveal from "./Reveal";
import styles from "./Work.module.css";

type Props = { dict: Dictionary };
const accents = ["#e7e7e7", "#b9b9b9", "#8d8d8d"];

export default function Work({ dict }: Props) {
  return (
    <section id="work" className={`section light-section ${styles.section}`}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">{dict.work.eyebrow}</p>
          <div className={styles.headingRow}>
            <h2 className="section-title">{dict.work.title} <em>{dict.work.titleEm}</em></h2>
            <p className={styles.sideNote}>{dict.work.note}</p>
          </div>
        </Reveal>

        <div className={styles.list}>
          {dict.work.projects.map((project, i) => (
            <Reveal key={project.name} delay={i * 80}>
              <article className={styles.project}>
                <div className={styles.visual} style={{ "--accent": accents[i % accents.length] } as CSSProperties}>
                  <div className={styles.browser}>
                    <div className={styles.browserBar}>
                      <span /><span /><span />
                      <div className={styles.urlBar}>{project.name.toLowerCase().replace(/\s/g, "")}.com</div>
                    </div>
                    <div className={styles.mock}>
                      <div className={styles.mockNav}>
                        <span className={styles.mockLogo}>{project.name.split(" ")[0]}</span>
                        <span className={styles.mockLinks}>About &nbsp; Rooms &nbsp; Contact</span>
                      </div>
                      <div className={styles.mockBody}>
                        <span className={styles.mockKicker}>{project.type}</span>
                        <span className={styles.mockTitle}>{project.name}</span>
                        <span className={styles.mockLine} />
                        <span className={`${styles.mockLine} ${styles.short}`} />
                        <span className={styles.mockButton}>Discover more</span>
                      </div>
                      <div className={styles.mockImage} />
                    </div>
                  </div>
                </div>

                <div className={styles.info}>
                  <div className={styles.meta}>
                    <span>{project.index}</span>
                    <span>{project.type}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className={styles.name}>{project.name}</h3>
                  <p className={styles.summary}>{project.summary}</p>
                  <div className={styles.footer}>
                    <div className={styles.tags}>
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <span className={styles.concept}>{dict.work.concept}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className={styles.workCta}>
            <p>{dict.work.cta}</p>
            <a href="#contact" className="btn btn-ghost">{dict.work.ctaButton} <ArrowUpRight size={16} /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
