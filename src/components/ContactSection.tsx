import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const address = "Jl. Ring Road Selatan No.291, Plurugan RT.11, Tirtonirmolo, Kasihan, Bantul, Daerah Istimewa Yogyakarta 55181";
const email = "helpdesk@kesh.co.id";
const mapsQuery = encodeURIComponent(address);
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
const contactDetails = [
  { icon: FiMapPin, label: "Alamat Kantor", text: address },
  { icon: FiMail, label: "Email", text: email, href: `mailto:${email}` },
  { icon: FiPhone, label: "Telepon", text: "+62 819 2886 2316", href: "tel:+6281928862316" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="shell contact-layout">
        <div>
          <div className="section-heading">
            <h2 id="contact-title" className="section-title">Hubungi Kami</h2>
            <p>Siap melayani kebutuhan transfer dana Anda</p>
          </div>
          <h3 className="contact-subtitle">Informasi Kontak</h3>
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
            title="Peta lokasi kantor KESH Indonesia"
            src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={mapsLink}>Buka di Google Maps</a>
        </div>
      </div>
    </section>
  );
}
