"use client";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-[90vh] flex flex-col items-center justify-center text-center bg-[#F5FFD7] px-6 pt-28 md:pt-32"
    >
      {/* Logo Bulat */}
      <div className="mb-8">
        <div className="w-20 h-20 md:w-24 md:h-24 bg-[#004833] rounded-full flex items-center justify-center">
          <Image
            src="https://storage.googleapis.com/kesh-storage/logo/kesh-logo-transparent.png"
            alt="KESH Logo"
            width={48}
            height={48}
            className="object-contain"
          />
        </div>
      </div>

      {/* Heading Utama */}
      <h1 className="text-[32px] md:text-[48px] font-bold text-[#004833] leading-tight">
        Transfer Dana <br />
        <span className="text-[#003F29]">Mudah & Aman</span>
      </h1>

      {/* Deskripsi */}
      <p className="mt-4 max-w-[600px] text-[#374151] text-[16px] leading-relaxed">
        KESH Indonesia adalah layanan keuangan PJP 3 terpercaya yang mendukung
        masyarakat lokal, UMKM, dan koperasi di Yogyakarta untuk melakukan
        transfer dana dengan mudah dan aman.
      </p>

      {/* Tombol CTA */}
      {/* <div className="mt-8">
        <a
          href="https://app.kesh.co.id/"
          className="inline-flex items-center gap-2 bg-[#004833] text-white px-6 py-3 rounded-full hover:bg-[#046E4D] transition-all"
        >
          Daftar Sekarang
          <span className="text-lg">→</span>
        </a>
      </div> */}
    </section>
  );
}
