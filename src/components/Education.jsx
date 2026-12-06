import { SectionHead } from "./SectionHead";

export function Education({ content }) {
  return (
    <section className="section section-tint" id={content.id}>
      <div className="wrap">
        <SectionHead
          eyebrow={content.eyebrow}
          heading={content.heading}
          note={content.note}
        />
        <div className="education-card" data-reveal>
          <div className="education-main">
            <span className="tag">{content.educationLabel}</span>
            <h3>{content.degree}</h3>
            <p className="education-school">
              {content.institution} <span>·</span> {content.dates}
            </p>
            <div className="education-divider" />
            <p className="eyebrow">{content.courseworkLabel}</p>
            <div className="course-list">
              {content.coursework.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
          <div className="education-side">
            <span className="education-star">✳</span>
            <p className="eyebrow">{content.achievementsLabel}</p>
            {content.achievements.map((item, index) => (
              <p className="achievement-line" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
