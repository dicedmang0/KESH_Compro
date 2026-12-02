import Image from "next/image";
import { FiArrowRight, FiCheck, FiUser, FiUsers } from "react-icons/fi";

export default function HeroSection() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="shell hero-layout">
        <div>
          <h1 id="hero-title">
            Transfer Dana <span>Mudah &amp; Aman</span>
          </h1>
          <p className="hero-description">
            Layanan keuangan PJP 3 untuk masyarakat, UMKM, dan koperasi di Yogyakarta.
          </p>
          <div className="hero-actions">
            <a className="button button-lime" href="#services">Lihat Layanan</a>
            <a className="button button-quiet" href="#contact">Hubungi Kami</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="transfer-card">
            <div className="transfer-heading">
              <span className="brand-mark">
                <Image src="/brand/kesh-logo-transparent.png" alt="" width={25} height={13} unoptimized />
              </span>
              <strong>Transfer Domestik</strong>
            </div>
            <div className="transfer-flow">
              <span className="transfer-party"><FiUser /></span>
              <FiArrowRight className="transfer-arrow" />
              <span className="transfer-party"><FiUsers /></span>
            </div>
            <span className="transfer-status"><FiCheck />Transfer berhasil</span>
          </div>
        </div>
      </div>
    </section>
  );
}
