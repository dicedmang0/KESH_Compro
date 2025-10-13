import { FaPaperPlane, FaStore } from "react-icons/fa";

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-20 md:py-28"
      style={{
        background:
          "linear-gradient(135deg, #FFFFFF 5%, rgba(197,242,103,5) 40%, #FFFFFF 80%)",
      }}
    >
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-[#004833] mb-3">
        Layanan Kami
      </h2>

      {/* Subtitle */}
      <p className="text-[#4B5563] text-lg md:text-xl mb-12">
        Transfer dana tanpa sistem perbankan tradisional
      </p>

      {/* Service Cards */}
      <div className="flex flex-wrap justify-center gap-8 max-w-5xl">
        {/* Card 1 */}
        <div
          className="bg-white rounded-2xl shadow-md border border-[#E5E7EB] p-8 text-left relative overflow-hidden transition-transform hover:scale-[1.02] duration-300"
          style={{ width: "357px", height: "425px" }}
        >
          {/* Accent Corner */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#E5E7EB] to-white rounded-bl-[2rem]" />
          <div className="relative z-10">
            {/* Gradient Icon */}
            <div
              className="w-14 h-14 flex items-center justify-center rounded-lg mb-6"
              style={{
                background:
                  "linear-gradient(90deg, #004833 0%, rgba(0,72,51,0.8) 100%)",
                  boxShadow:
                  "0px 4px 6px rgba(0,0,0,0.10), 0px 10px 15px rgba(0,0,0,0.10)",
              }}
            >
              <FaPaperPlane className="text-white text-2xl" />
            </div>
            <h3 className="text-[20px] font-semibold text-[#004833] mb-3">
              Transfer Domestik
            </h3>
            <p className="text-[#374151] text-[15px] leading-relaxed">
              Kirim dan terima dana antar wilayah di seluruh Indonesia dengan
              mudah, cepat, dan biaya terjangkau.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div
          className="bg-white rounded-2xl shadow-md border border-[#E5E7EB] p-8 text-left relative overflow-hidden transition-transform hover:scale-[1.02] duration-300"
          style={{ width: "357px", height: "425px" }}
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#E5E7EB] to-white rounded-bl-[2rem]" />
          <div className="relative z-10">
            <div
              className="w-14 h-14 flex items-center justify-center rounded-lg mb-6"
              style={{
                background:
                  "linear-gradient(90deg, #004833 0%, rgba(0,72,51,0.8) 100%)",
                  boxShadow:
                  "0px 4px 6px rgba(0,0,0,0.10), 0px 10px 15px rgba(0,0,0,0.10)",
              }}
            >
              <FaStore className="text-white text-2xl" />
            </div>
            <h3 className="text-[20px] font-semibold text-[#004833] mb-3">
              Dukungan UMKM
            </h3>
            <p className="text-[#374151] text-[15px] leading-relaxed">
              Solusi pembayaran khusus untuk UMKM dan koperasi, membantu
              transaksi bisnis dengan sistem yang fleksibel dan mudah dipahami.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
