import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="text-white py-[96px] px-[24px] md:px-[144px]"
      style={{
        background:
          "linear-gradient(135deg, #004833 0%, rgba(0,72,51,0.95) 100%)",
      }}
    >
      <div className="max-w-[1152px] mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Hubungi Kami</h2>
          <p className="text-gray-200 text-lg">
            Siap melayani kebutuhan transfer dana Anda
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left - Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-8">Informasi Kontak</h3>

            {/* Alamat */}
            <div className="flex items-start gap-4 mb-6">
              <div
                className="flex-shrink-0 w-[48px] h-[48px] flex items-center justify-center rounded-xl"
                style={{
                  background:
                    "linear-gradient(-45deg, #C5F267 0%, rgba(197,242,103,0.8) 100%)",
                  boxShadow:
                    "0px 4px 6px rgba(0,0,0,0.10), 0px 10px 15px rgba(0,0,0,0.10)",
                }}
              >
                <FaMapMarkerAlt className="text-[#004833] text-lg" />
              </div>
              <div>
                <p className="font-semibold mb-1">Alamat Kantor</p>
                <p className="text-gray-200 leading-relaxed text-[12px]">
                  Jl. Ring Road Selatan, Plurugan, Tirtonirmolo, Kasihan,
                  Bantul, Daerah Istimewa Yogyakarta 55181
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4 mb-6">
              <div
                className="flex-shrink-0 w-[48px] h-[48px] flex items-center justify-center rounded-xl"
                style={{
                  background:
                    "linear-gradient(-45deg, #C5F267 0%, rgba(197,242,103,0.8) 100%)",
                  boxShadow:
                    "0px 4px 6px rgba(0,0,0,0.10), 0px 10px 15px rgba(0,0,0,0.10)",
                }}
              >
                <FaEnvelope className="text-[#004833] text-lg" />
              </div>
              <div>
                <p className="font-semibold mb-1">Email</p>
                <p className="text-gray-200 text-[12px]">helpdesk@keshindonesia.com</p>
              </div>
            </div>

            {/* Telepon */}
            <div className="flex items-start gap-4">
              <div
                className="flex-shrink-0 w-[48px] h-[48px] flex items-center justify-center rounded-xl"
                style={{
                  background:
                    "linear-gradient(-45deg, #C5F267 0%, rgba(197,242,103,0.8) 100%)",
                  boxShadow:
                    "0px 4px 6px rgba(0,0,0,0.10), 0px 10px 15px rgba(0,0,0,0.10)",
                }}
              >
                <FaPhone className="text-[#004833] text-lg" />
              </div>
              <div>
                <p className="font-semibold mb-1">Telepon</p>
                <p className="text-gray-200 text-[12px]"> +62 819 2886 2316</p>
              </div>
            </div>
          </div>

          {/* Right - Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <iframe
              title="KESH Indonesia Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d293.78309902943914!2d110.34199402636938!3d-7.825924524038863!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sid!4v1760341917995!5m2!1sen!2sid"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
