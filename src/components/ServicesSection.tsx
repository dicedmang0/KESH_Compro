import { FiRepeat, FiShoppingBag } from "react-icons/fi";

const services = [
  {
    title: "Transfer Domestik",
    description: "Kirim dan terima dana antar wilayah di seluruh Indonesia dengan mudah, cepat, dan biaya terjangkau.",
    icon: FiRepeat,
  },
  {
    title: "Dukungan UMKM",
    description: "Solusi pembayaran khusus untuk UMKM dan koperasi, membantu transaksi bisnis dengan sistem yang fleksibel dan mudah dipahami.",
    icon: FiShoppingBag,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="services-title" className="section-title">Layanan Kami</h2>
          <p>Transfer dana tanpa sistem perbankan tradisional</p>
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
