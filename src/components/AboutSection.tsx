export default function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-[80vh] flex flex-col items-center justify-center text-center bg-white px-6 py-20 md:py-28"
    >
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-[#004833] mb-3">
        Tentang Kami
      </h2>

      {/* Subtitle */}
      <p className="text-[#4B5563] text-lg md:text-xl mb-12">
        Membangun jembatan keuangan untuk masyarakat Indonesia
      </p>

      {/* Subsection: Misi Kami */}
      <div className="max-w-3xl">
        <h3 className="text-2xl font-semibold text-[#004833] mb-4">Misi Kami</h3>

        <p className="text-[#374151] text-[16px] leading-relaxed mb-6">
          KESH Indonesia berkomitmen menghadirkan layanan keuangan yang inklusif,
          mudah diakses, dan terpercaya bagi seluruh lapisan masyarakat di
          Daerah Istimewa Yogyakarta.
        </p>

        <p className="text-[#374151] text-[16px] leading-relaxed">
          KESH Indonesia hadir sebagai solusi keuangan lokal yang membantu
          masyarakat melakukan transfer dana tanpa kerumitan sistem perbankan
          tradisional. Kami fokus membangun jaringan yang kuat bersama komunitas,
          koperasi, dan pelaku UMKM agar layanan kami benar-benar bermanfaat
          bagi ekonomi daerah.
        </p>
      </div>
    </section>
  );
}
