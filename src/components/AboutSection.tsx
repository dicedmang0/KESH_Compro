import { FiTarget } from "react-icons/fi";

export default function AboutSection() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="shell about-layout">
        <div>
          <h2 id="about-title" className="section-label">Tentang Kami</h2>
          <p className="section-title about-title">
            Membangun jembatan keuangan untuk <em>masyarakat Indonesia</em>
          </p>
        </div>
        <article className="mission">
          <div className="mission-heading">
            <span className="icon-box"><FiTarget aria-hidden="true" /></span>
            <h3>Misi Kami</h3>
          </div>
          <p>
            KESH Indonesia berkomitmen menghadirkan layanan keuangan yang inklusif,
            mudah diakses, dan terpercaya bagi seluruh lapisan masyarakat di
            Daerah Istimewa Yogyakarta.
          </p>
          <p>
            KESH Indonesia hadir sebagai solusi keuangan lokal yang membantu
            masyarakat melakukan transfer dana tanpa kerumitan sistem perbankan
            tradisional. Kami fokus membangun jaringan yang kuat bersama komunitas,
            koperasi, dan pelaku UMKM agar layanan kami benar-benar bermanfaat
            bagi ekonomi daerah.
          </p>
        </article>
      </div>
    </section>
  );
}
