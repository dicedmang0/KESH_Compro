import Image from "next/image";
import { FiArrowRight, FiCheck, FiUser, FiUsers } from "react-icons/fi";
import type { SiteCopy } from "@/content";

export default function HeroSection({ copy }: { copy: SiteCopy }) {
  const { hero, services, contact } = copy;

  return (
    <section id="home" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="shell hero-layout">
        <div>
          <h1 id="hero-title" data-language-text>
            {hero.title} <span>{hero.accent}</span>
          </h1>
          <p className="hero-description" data-language-text>
            {hero.description}
          </p>
          <div className="hero-actions">
            <a className="button button-lime" href="#services">
              <span data-language-text>{hero.servicesAction}</span>
            </a>
            <a className="button button-quiet" href="#contact">
              <span data-language-text>{contact.title}</span>
            </a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="transfer-card">
            <div className="transfer-heading">
              <span className="brand-mark">
                <Image src="/brand/kesh-logo-transparent.png" alt="" width={25} height={13} unoptimized />
              </span>
              <strong>{services.domestic.title}</strong>
            </div>
            <div className="transfer-flow">
              <span className="transfer-party"><FiUser /></span>
              <FiArrowRight className="transfer-arrow" />
              <span className="transfer-party"><FiUsers /></span>
            </div>
            <span className="transfer-status"><FiCheck />{hero.status}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
