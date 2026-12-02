import { FiRepeat, FiShoppingBag } from "react-icons/fi";
import type { SiteCopy } from "@/content";

export default function ServicesSection({ copy }: { copy: SiteCopy["services"] }) {
  const services = [
    { ...copy.domestic, icon: FiRepeat },
    { ...copy.business, icon: FiShoppingBag },
  ];

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="services-title" className="section-title">{copy.title}</h2>
          <p>{copy.description}</p>
        </div>
        <div className="service-grid">
          {services.map(({ title, description, icon: Icon }) => (
            <article className="service-card" key={title}>
              <span className="icon-box"><Icon aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
