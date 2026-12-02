import { FiMapPin, FiShield, FiTrendingUp, FiZap } from "react-icons/fi";
import type { SiteCopy } from "@/content";

export default function WhyKeshSection({ copy }: { copy: SiteCopy["why"] }) {
  const benefits = [
    { ...copy.easy, icon: FiZap },
    { ...copy.safe, icon: FiShield },
    { ...copy.local, icon: FiMapPin },
    { ...copy.growth, icon: FiTrendingUp },
  ];

  return (
    <section id="why" className="section why" aria-labelledby="why-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="why-title" className="section-title">{copy.title}</h2>
          <p>{copy.description}</p>
        </div>
        <ul className="benefit-grid">
          {benefits.map(({ icon: Icon, title, description }) => (
            <li className="benefit-card" key={title}>
              <span className="icon-box"><Icon aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
