import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import type { SiteCopy } from "@/content";

const address = "Jl. Ring Road Selatan No.291, Plurugan RT.11, Tirtonirmolo, Kasihan, Bantul, Daerah Istimewa Yogyakarta 55181";
const email = "helpdesk@kesh.co.id";
const mapsEmbed = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.65868817404!2d110.33931397617985!3d-7.825902292195195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a57a78e18b8a9%3A0x6833d6019eadd006!2sKesh%20Indonesia!5e0!3m2!1sen!2sid!4v1796188460192!5m2!1sen!2sid";
const mapsLink = "https://www.google.com/maps?cid=7508580306202251270";

export default function ContactSection({ copy }: { copy: SiteCopy["contact"] }) {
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
            src={mapsEmbed}
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <a href={mapsLink}><span data-language-text>{copy.mapsAction}</span></a>
        </div>
      </div>
    </section>
  );
}
