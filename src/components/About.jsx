import { ArrowRight } from "lucide-react";
import { SectionHead } from "./SectionHead";

export function About({ profile, content }) {
  return (
    <section className="section wrap" id="about">
      <SectionHead
        eyebrow={content.eyebrow}
        heading={content.heading}
        note={content.note}
      />
      <div className="about-grid">
        <div className="about-copy" data-reveal>
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <a className="text-link" href={content.linkHref}>
            {content.linkLabel} <ArrowRight size={15} />
          </a>
        </div>
        <div className="portrait-card" data-reveal>
          <div className="portrait-backdrop" aria-label={profile.portraitAlt}>
            {profile.portrait ? (
              <img
                className="portrait-image"
                src={profile.portrait}
                alt={profile.portraitAlt}
              />
            ) : (
              <>
                <span className="portrait-sun" />
                <span className="portrait-shape shape-a" />
                <span className="portrait-shape shape-b" />
                <div className="portrait-initials">{profile.initials}</div>
                <span className="portrait-note">{content.portraitNote}</span>
                <span className="portrait-cross">✳</span>
              </>
            )}
          </div>
          <div className="portrait-caption">
            <span>{profile.name.toUpperCase()}</span>
            <span>{profile.locationShort}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
