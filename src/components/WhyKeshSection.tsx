import { FaShieldAlt, FaClock, FaDollarSign, FaHeadset } from "react-icons/fa";

export default function WhyKeshSection() {
  const items = [
    {
      icon: <FaShieldAlt className="text-[#004833] text-2xl" />,
      title: "Mudah Digunakan",
      desc: "Proses cepat tanpa perlu rekening bank.",
    },
    {
      icon: <FaClock className="text-[#004833] text-2xl" />,
      title: "Aman & Terpercaya",
      desc: "Setiap transaksi diverifikasi oleh tim KESH.",
    },
    {
      icon: <FaDollarSign className="text-[#004833] text-2xl" />,
      title: "Dekat dengan Masyarakat",
      desc: "Fokus di Yogyakarta, memahami kebutuhan lokal.",
    },
    {
      icon: <FaHeadset className="text-[#004833] text-2xl" />,
      title: "Berkomitmen untuk Tumbuh",
      desc: "Kami berkembang bersama pengguna dan mitra setiap hari.",
    },
  ];

  return (
    <section
      id="why"
      className="flex flex-col items-center text-center px-6 py-20 md:py-28"
      style={{
        background:
          "linear-gradient(135deg, #FFFFFF 30%, rgba(197,242,103,1) 45%, #FFFFFF 70%)",
      }}
    >
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-[#004833] mb-3">
        Mengapa Memilih KESH?
      </h2>
      <p className="text-[#4B5563] text-lg md:text-xl mb-16">
        Kepercayaan adalah fondasi utama layanan kami
      </p>

      {/* Feature Items */}
      <div className="flex flex-wrap justify-center gap-10 md:gap-10 max-w-6xl">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center w-[254px] h-[268px]"
          >
            {/* Icon Box with Dual Shadow */}
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style={{
                background:
                  "linear-gradient(-45deg, #C5F267 0%, rgba(197,242,103,0.8) 100%)",
                boxShadow:
                  "0px 4px 6px rgba(0,0,0,0.10), 0px 10px 15px rgba(0,0,0,0.10)",
              }}
            >
              {item.icon}
            </div>

            <h3 className="text-lg font-semibold text-[#004833] mb-3">
              {item.title}
            </h3>
            <p className="text-[#374151] text-[15px] leading-relaxed max-w-[220px]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
