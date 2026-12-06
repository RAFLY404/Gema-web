import { ArrowUpRight } from "lucide-react";
import { SectionHead } from "./SectionHead";

export function Projects({ profile, content }) {
  return (
    <section className="section section-tint" id={content.id}>
      <div className="wrap">
        <SectionHead
          eyebrow={content.eyebrow}
          heading={content.heading}
          note={content.note}
        />
        <div className="project-grid">
          {content.items.map((project, index) => (
            <article
              className={`project-card project-${(index % 4) + 1}`}
              key={project.number}
              data-reveal
            >
              <div className="project-top">
                <span>
                  {project.number} / {content.cardTypeLabel}
                </span>
                <span className="project-glyph">{project.icon || "◈"}</span>
              </div>
              <div className="project-body">
                <span className="project-tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p className="project-role">{project.role}</p>
                <div className="project-details">
                  <div>
                    <span>{content.detailLabels.problem}</span>
                    <p>{project.problem}</p>
                  </div>
                  <div>
                    <span>{content.detailLabels.approach}</span>
                    <p>{project.approach}</p>
                  </div>
                  <div>
                    <span>{content.detailLabels.result}</span>
                    <p>{project.result}</p>
                  </div>
                </div>
                <a
                  href={
                    project.href ||
                    `mailto:${profile.email}?subject=${encodeURIComponent(`Project: ${project.title}`)}`
                  }
                  className="text-link"
                >
                  {/* {content.readMoreLabel} <ArrowUpRight size={14} /> */}
                </a>
              </div>
            </article>
          ))}
        </div>
        {content.editNote && <p className="edit-note">{content.editNote}</p>}
      </div>
    </section>
  );
}
