import type { Dictionary } from "@/lib/i18n";
import Reveal from "./Reveal";
import styles from "./Services.module.css";

export default function Services({ dict }: { dict: Dictionary }) {
  return (
    <section id="services" className={`section ${styles.section}`}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">{dict.services.eyebrow}</p>
          <div className={styles.top}>
            <h2 className="section-title">{dict.services.titleTop}<br />{dict.services.titleBottom}</h2>
            <p className="lede">{dict.services.lede}</p>
          </div>
        </Reveal>

        <div className={styles.list}>
          {dict.services.items.map((service, i) => (
            <Reveal key={service.number} delay={i * 60}>
              <article className={styles.row}>
                <span className={styles.number}>{service.number}</span>
                <div className={styles.titleWrap}>
                  <h3 className={styles.title}>{service.title}</h3>
                  <div className={styles.mobileItems}>
                    {service.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
                <p className={styles.description}>{service.description}</p>
                <div className={styles.items}>
                  {service.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
