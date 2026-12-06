export function SectionHead({ eyebrow, heading, note }) {
  return (
    <div className="section-head" data-reveal>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>
          {heading[0]} <em>{heading[1]}</em>
        </h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}
