import { site } from "@/lib/site";
import type { Dictionary, Locale } from "@/lib/i18n";
import { industries, industrySlugs } from "@/lib/industries";
import { ArrowUpRight } from "./Icons";
import styles from "./Footer.module.css";

export default function Footer({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <a href="#top" className={styles.brand} aria-label="49 Digital — back to top">
            <span className={styles.mark}>49</span>
            <span className={styles.word}>Digital</span>
          </a>

          <p className={styles.statement}>{dict.footer.statement}</p>

          <a href="#contact" className={styles.cta}>{dict.footer.cta} <ArrowUpRight size={16} /></a>
        </div>

        <nav className={styles.links} aria-label="Industries">
          {industrySlugs.map((slug) => (
            <a key={slug} href={`/${locale}/services/${slug}`}>{industries[locale][slug].nav}</a>
          ))}
          {locale === "de" && site.address && <a href="/de/impressum">Impressum</a>}
        </nav>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} 49 Digital. {dict.footer.rights}</p>

          <div className={styles.socials}>
            {site.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}</a>
            ))}
            <a href={site.telegram} target="_blank" rel="noreferrer">Telegram</a>
          </div>

          <p className={styles.credit}>{dict.footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}
