import { SectionHead } from "./SectionHead";

export function Skills({ content }) {
  return (
    <section className="section wrap" id={content.id}>
      <SectionHead
        eyebrow={content.eyebrow}
        heading={content.heading}
        note={content.note}
      />
      <div className="skill-groups">
        {content.groups.map((group, index) => (
          <article className="skill-group" key={group.name} data-reveal>
            <span className="skill-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{group.name}</h3>
            <div className="skill-list">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
