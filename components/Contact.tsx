"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";
import { ArrowRight } from "./Icons";
import styles from "./Contact.module.css";

type Status = "idle" | "sending" | "success" | "error";
type Props = { dict: Dictionary };

export default function Contact({ dict }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get("website")) return;

    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(data)),
        headers: { "Content-Type": "application/json" },
      });

      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error("CONTACT_DELIVERY_FAILED");

      setStatus("success");
      setMessage(dict.contact.success);
      form.reset();
    } catch {
      setStatus("error");
      setMessage(dict.contact.error);
    }
  }

  return (
    <section id="contact" className={`section light-section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.left}>
            <p className="eyebrow">{dict.contact.eyebrow}</p>
            <h2 className={styles.headline}>{dict.contact.titleTop}<br /><em>{dict.contact.titleEm}</em></h2>
            <p className={styles.intro}>{dict.contact.intro}</p>

            <div className={styles.direct}>
              <a href={`mailto:${site.email}`} className={styles.email}>
                {site.email}
                <ArrowRight size={17} />
              </a>
              <a href={site.whatsapp} className={styles.whatsapp} target="_blank" rel="noreferrer">
                {dict.contact.whatsapp} · {site.phoneDisplay}
              </a>
              <a href={site.telegram} className={styles.telegram} target="_blank" rel="noreferrer">
                {dict.contact.telegram} · {site.telegramHandle}
              </a>
            </div>

            <p className={styles.availability}><span /> {dict.contact.availability}</p>
            <p className={styles.languages}>English · العربية · 中文 · 日本語</p>
          </div>

          <form className={styles.form} onSubmit={onSubmit} aria-label="Project enquiry form">
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="name">{dict.contact.name}</label>
                <input id="name" name="name" required minLength={2} maxLength={120} autoComplete="name" placeholder={dict.contact.namePlaceholder} />
              </div>
              <div className={styles.field}>
                <label htmlFor="email">{dict.contact.email}</label>
                <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder={dict.contact.emailPlaceholder} />
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="company">{dict.contact.company}</label>
                <input id="company" name="company" maxLength={160} autoComplete="organization" placeholder={dict.contact.companyPlaceholder} />
              </div>
              <div className={styles.field}>
                <label htmlFor="budget">{dict.contact.budget}</label>
                <select id="budget" name="budget" defaultValue="">
                  <option value="" disabled>{dict.contact.budgetPlaceholder}</option>
                  {dict.contact.budgetOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="project">{dict.contact.project}</label>
              <select id="project" name="project" defaultValue="">
                <option value="" disabled>{dict.contact.projectPlaceholder}</option>
                {dict.contact.projectOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="message">{dict.contact.message}</label>
              <textarea id="message" name="message" rows={4} required minLength={10} maxLength={4000} placeholder={dict.contact.messagePlaceholder} />
            </div>

            <div className={styles.honeypot} aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            <button type="submit" className={`btn ${styles.submit}`} disabled={status === "sending"}>
              {status === "sending" ? dict.contact.sending : dict.contact.submit}
              {status === "sending" ? <span className={styles.spinner} aria-hidden="true" /> : <ArrowRight size={16} />}
            </button>

            <p className={styles.smallPrint}>{dict.contact.smallPrint}</p>

            {message && (
              <p role={status === "error" ? "alert" : "status"} aria-live="polite" className={`${styles.status} ${status === "error" ? styles.error : styles.success}`}>
                {status === "success" && <span className={styles.statusMark} aria-hidden="true">✓</span>}
                {message}
                {status === "error" && <> <a href={`mailto:${site.email}`}>{dict.contact.emailDirect}</a>.</>}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
