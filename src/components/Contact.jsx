import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionHead } from "./SectionHead";

export function Contact({ profile, content }) {
  const [sent, setSent] = useState(false);
  const labels = content.form;

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      form.get("subject") || labels.emailSubjectFallback,
    );
    const body = encodeURIComponent(
      `${labels.emailGreeting} ${profile.name},\n\n${form.get("message")}\n\nFrom: ${form.get("name")} (${form.get("email")})`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="section contact-section" id={content.id}>
      <div className="wrap">
        <SectionHead
          eyebrow={content.eyebrow}
          heading={content.heading}
          note={content.note}
        />
        <div className="contact-grid">
          <div className="contact-info" data-reveal>
            <p>{content.intro}</p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
              <ArrowUpRight size={17} />
            </a>
            <div className="social-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                {content.socialLabels.linkedin}
                <ArrowUpRight size={14} />
              </a>
              <span>·</span>
              <a href={`mailto:${profile.email}`}>
                {content.socialLabels.email}
                <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="contact-availability">
              <span className="status-dot" /> {profile.availability}
            </div>
          </div>
          <form className="contact-form" onSubmit={submit} data-reveal>
            <div className="form-row">
              <label>
                {labels.nameLabel}
                <input
                  name="name"
                  placeholder={labels.namePlaceholder}
                  required
                  autoComplete="name"
                />
              </label>
              <label>
                {labels.emailLabel}
                <input
                  type="email"
                  name="email"
                  placeholder={labels.emailPlaceholder}
                  required
                  autoComplete="email"
                />
              </label>
            </div>
            <label>
              {labels.subjectLabel}
              <input name="subject" placeholder={labels.subjectPlaceholder} />
            </label>
            <label>
              {labels.messageLabel}
              <textarea
                name="message"
                rows="4"
                placeholder={labels.messagePlaceholder}
                required
              />
            </label>
            <button className="button button-dark" type="submit">
              {sent ? labels.sendingLabel : labels.submitLabel}
              <ArrowUpRight size={16} />
            </button>
            <p className="form-hint" aria-live="polite">
              {sent ? labels.sentNotice || labels.hint : labels.hint}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
