import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";

export function Hero({ profile, content }) {
  const [firstName, ...lastNames] = profile.name.split(" ");
  return (
    <section className="hero wrap" id="top">
      <div className="hero-copy" data-reveal>
        <p className="eyebrow">
          <span className="status-dot" /> {content.availabilityLabel}
        </p>
        <h1>
          {firstName}
          <br />
          <em>{lastNames.join(" ")}.</em>
        </h1>
        <p className="hero-line">{content.positioning}</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#projects">
            {content.primaryLabel} <ArrowDownRight size={16} />
          </a>
          {/* <a className="button button-quiet" href={profile.cv} download>
            {content.secondaryLabel} <ArrowDown size={15} />
          </a> */}
        </div>
      </div>
      <div className="hero-aside" data-reveal>
        <div className="hero-orbit">
          <div className="orbit-ring ring-one" />
          <div className="orbit-ring ring-two" />
          <div className="orbit-center">
            <span>{profile.initials[0]}</span>
            <small>{content.orbitalLabel}</small>
          </div>
          <span className="orbit-star star-one">✳</span>
          <span className="orbit-star star-two">✳</span>
          <span className="orbit-caption">
            {content.orbitalNote[0]}
            <br />
            {content.orbitalNote[1]}
          </span>
        </div>
        <p className="hero-location">
          <span>{content.locationLabel}</span> {profile.location}{" "}
          <ArrowUpRight size={13} />
        </p>
      </div>
      <a className="scroll-cue" href={content.scrollTarget}>
        <span>{content.scrollLabel}</span>
        <span className="scroll-line" />
      </a>
    </section>
  );
}
