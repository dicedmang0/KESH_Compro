import { FiTarget } from "react-icons/fi";
import type { SiteCopy } from "@/content";

export default function AboutSection({ copy }: { copy: SiteCopy }) {
  const { about, nav } = copy;

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="shell about-layout">
        <div>
          <h2 id="about-title" className="section-label">{nav.about}</h2>
          <p className="section-title about-title">
            {about.tagline} <em>{about.accent}</em>
          </p>
        </div>
        <article className="mission">
          <div className="mission-heading">
            <span className="icon-box"><FiTarget aria-hidden="true" /></span>
            <h3>{about.missionTitle}</h3>
          </div>
          <p>{about.commitment}</p>
          <p>{about.community}</p>
        </article>
      </div>
    </section>
  );
}
