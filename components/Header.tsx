"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { locales, localeNames, type Dictionary, type Locale } from "@/lib/i18n";
import { ArrowUpRight, CloseIcon, GlobeIcon, MenuIcon } from "./Icons";
import styles from "./Header.module.css";

type Props = { dict: Dictionary; locale: Locale };

export default function Header({ dict, locale }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { label: dict.nav.work, href: "#work" },
    { label: dict.nav.services, href: "#services" },
    { label: dict.nav.process, href: "#process" },
    { label: dict.nav.studio, href: "#studio" },
    { label: dict.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.brand} aria-label="49 Digital — home">
          <span className={styles.mark}>49</span>
          <span className={styles.wordmark}>Digital</span>
        </a>

        <nav className={styles.desktopNav} aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink}>{link.label}</a>
          ))}
        </nav>

        <div className={styles.right}>
          <div className={styles.lang}>
            <GlobeIcon />
            {locales.map((code) => (
              <a
                key={code}
                href={`/${code}`}
                className={code === locale ? styles.active : ""}
                aria-current={code === locale ? "page" : undefined}
                hrefLang={code === "zh" ? "zh-Hans" : code}
              >
                {localeNames[code]}
              </a>
            ))}
          </div>

          <a href="#contact" className={styles.headerCta}>
            {dict.nav.cta} <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : dict.nav.menu}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div id="mobile-menu" className={`${styles.mobileMenu} ${open ? styles.mobileOpen : ""}`}>
        <nav aria-label="Mobile">
          {links.map((link, i) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className={styles.mobileLink}>
              <span>0{i + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.mobileBottom}>
          <div className={styles.mobileLangs}>
            {locales.map((code) => (
              <a key={code} href={`/${code}`} className={code === locale ? styles.active : ""}>{localeNames[code]}</a>
            ))}
          </div>
          <div className={styles.mobileMeta}>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <p>{site.telegramHandle} · {site.phoneDisplay}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
