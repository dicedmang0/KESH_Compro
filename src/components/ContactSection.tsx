import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import type { Locale, SiteCopy } from "@/content";

const address = "Jl. Ring Road Selatan No.291, Plurugan RT.11, Tirtonirmolo, Kasihan, Bantul, Daerah Istimewa Yogyakarta 55181";
const email = "helpdesk@kesh.co.id";
const mapsQuery = encodeURIComponent(address);
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

export default function ContactSection({ copy, lang }: { copy: SiteCopy["contact"]; lang: Locale }) {
  const contactDetails = [
    { icon: FiMapPin, label: copy.address, text: address },
    { icon: FiMail, label: copy.email, text: email, href: `mailto:${email}` },
    { icon: FiPhone, label: copy.phone, text: "+62 819 2886 2316", href: "tel:+6281928862316" },
  ];

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="shell contact-layout">
        <div>
          <div className="section-heading">
            <h2 id="contact-title" className="section-title">{copy.title}</h2>
            <p>{copy.description}</p>
          </div>
          <h3 className="contact-subtitle">{copy.details}</h3>
          <address className="contact-details">
            {contactDetails.map(({ icon: Icon, label, text, href }) => (
              <div className="contact-item" key={label}>
                <span className="icon-box"><Icon aria-hidden="true" /></span>
                <div>
                  <p>{label}</p>
                  {href ? <a href={href}>{text}</a> : <span>{text}</span>}
                </div>
              </div>
            ))}
          </address>
        </div>
        <div className="map-card">
          <iframe
            title={copy.mapTitle}
            src={`https://www.google.com/maps?q=${mapsQuery}&output=embed&hl=${lang}`}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={mapsLink}><span data-language-text>{copy.mapsAction}</span></a>
        </div>
      </div>
    </section>
  );
}
