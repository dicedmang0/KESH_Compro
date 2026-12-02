import { FiMapPin, FiShield, FiTrendingUp, FiZap } from "react-icons/fi";

const benefits = [
  { icon: FiZap, title: "Mudah Digunakan", description: "Proses cepat tanpa perlu rekening bank." },
  { icon: FiShield, title: "Aman & Terpercaya", description: "Setiap transaksi diverifikasi oleh tim KESH." },
  { icon: FiMapPin, title: "Dekat dengan Masyarakat", description: "Fokus di Yogyakarta, memahami kebutuhan lokal." },
  { icon: FiTrendingUp, title: "Berkomitmen untuk Tumbuh", description: "Kami berkembang bersama pengguna dan mitra setiap hari." },
];

export default function WhyKeshSection() {
  return (
    <section id="why" className="section why" aria-labelledby="why-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="why-title" className="section-title">Mengapa Memilih KESH?</h2>
          <p>Kepercayaan adalah fondasi utama layanan kami</p>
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
