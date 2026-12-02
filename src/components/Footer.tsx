import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <Brand />
            <p>
              Layanan keuangan PJP 3 terpercaya yang mendukung masyarakat lokal,
              UMKM, dan koperasi di Yogyakarta untuk melakukan transfer dana
              dengan mudah dan aman.
            </p>
          </div>
          <nav className="footer-nav" aria-label="Navigasi footer">
            <a href="#about">Tentang Kami</a>
            <a href="#services">Layanan</a>
            <a href="#why">Mengapa KESH</a>
            <a href="#contact">Kontak</a>
          </nav>
        </div>
        <p className="footer-legal">© 2026 KESH Indonesia. Semua hak dilindungi undang-undang.</p>
      </div>
    </footer>
  );
}
