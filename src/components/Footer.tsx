import { FaInstagram, FaFacebookF } from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      className="text-gray-300 pt-16 pb-8 px-6 md:px-0"
      style={{ backgroundColor: "#0E1624" }}
    >
      <div className="max-w-[1152px] mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-[32px] pb-[48px] border-b border-white/10">
          {/* Column 1 - Company Info */}
          <div>
            {/* Logo */}
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="https://storage.googleapis.com/kesh-storage/logo/kesh-logo-transparent.png"
                alt="KESH Logo"
                width={48}
                height={48}
                className="object-contain"
              />
              <span className="font-semibold text-white">KESH Indonesia</span>
            </div>

            <p className="text-sm leading-relaxed mb-6 text-gray-400 max-w-xs">
              Layanan keuangan PJP 3 terpercaya yang mendukung masyarakat lokal,
              UMKM, dan koperasi di Yogyakarta untuk melakukan transfer dana
              dengan mudah dan aman.
            </p>

            {/* Social Media */}
            <div className="flex gap-3">
              <a
                href="#"
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: "#C5F267",
                  boxShadow:
                    "0px 4px 6px rgba(0,0,0,0.10), 0px 10px 15px rgba(0,0,0,0.10)",
                }}
              >
                <FaInstagram className="text-[#004833]" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: "#C5F267",
                  boxShadow:
                    "0px 4px 6px rgba(0,0,0,0.10), 0px 10px 15px rgba(0,0,0,0.10)",
                }}
              >
                <FaFacebookF className="text-[#004833]" />
              </a>
            </div>
          </div>

          {/* Column 2 - Layanan */}
          {/* <div>
            <h3 className="text-white font-semibold mb-4">Layanan</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#">Transfer Domestik</a>
              </li>
              <li>
                <a href="#">Dukungan UMKM</a>
              </li>
              <li>
                <a href="#">Kemitraan Koperasi</a>
              </li>
            </ul>
          </div> */}

          {/* Column 3 - Perusahaan */}
          {/* <div>
            <h3 className="text-white font-semibold mb-4">Perusahaan</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#">Tentang Kami</a>
              </li>
              <li>
                <a href="#">Karir</a>
              </li>
              <li>
                <a href="#">Kebijakan Privasi</a>
              </li>
              <li>
                <a href="#">Syarat & Ketentuan</a>
              </li>
            </ul>
          </div> */}
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-xs text-gray-500">
          <p>© 2025 KESH Indonesia. Semua hak dilindungi undang-undang.</p>
        </div>
      </div>
    </footer>
  );
}
