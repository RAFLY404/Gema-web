import { ArrowUpRight } from "lucide-react";
import { SectionHead } from "./SectionHead";

export function Experience({ content }) {
  return (
    <section className="section wrap" id={content.id}>
      <SectionHead
        eyebrow={content.eyebrow}
        heading={content.heading}
        note={content.note}
      />
      <div className="timeline">
        {content.items.map((item, index) => (
          <article
            className="timeline-item"
            key={`${item.organization}-${index}`}
            data-reveal
          >
            <div className="timeline-date">{item.dates}</div>
            <div className="timeline-marker" />
            <div className="timeline-content">
              <div className="timeline-title">
                <div>
                  <span className="tag">{item.type}</span>
                  <h3>{item.role}</h3>
                  <p className="organization">{item.organization}</p>
                </div>
                <ArrowUpRight className="experience-arrow" size={18} />
              </div>
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      {content.editNote && <p className="edit-note">{content.editNote}</p>}
    </section>
  );
}
