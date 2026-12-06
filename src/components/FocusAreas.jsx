import { ArrowUpRight } from "lucide-react";
import { SectionHead } from "./SectionHead";

export function FocusAreas({ content }) {
  return (
    <section className="section section-tint" id={content.id}>
      <div className="wrap">
        <SectionHead
          eyebrow={content.eyebrow}
          heading={content.heading}
          note={content.note}
        />
        <div className="focus-grid">
          {content.items.map((item, index) => (
            <article className="focus-card" key={item.title} data-reveal>
              <span className="focus-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="focus-mark">{item.icon}</span>
              <h3>{item.title}</h3>
              <ArrowUpRight className="focus-arrow" size={16} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
