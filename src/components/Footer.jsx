import { ArrowUpRight } from "lucide-react";

export function Footer({ profile, content }) {
  return (
    <footer className="footer wrap">
      <a className="wordmark" href="#top" aria-label={profile.name}>
        {profile.initials}
        <span>.</span>
      </a>
      <p>{content.note}</p>
      <a className="back-top" href="#top">
        {content.backToTop}
        <ArrowUpRight size={14} />
      </a>
      <span className="copyright">
        {content.copyrightPrefix} {new Date().getFullYear()} {profile.name}
      </span>
    </footer>
  );
}
