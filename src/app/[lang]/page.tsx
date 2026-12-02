import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WhyKeshSection from "@/components/WhyKeshSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { content, getLocale, type LocaleParams } from "@/content";

export default async function HomePage({ params }: { params: LocaleParams }) {
  const lang = await getLocale(params);
  const copy = content[lang];

  return (
    <>
      <a className="skip-link" href="#home">{copy.skip}</a>
      <Navbar lang={lang} copy={copy.nav} />
      <main>
        <HeroSection copy={copy} />
        <AboutSection copy={copy} />
        <ServicesSection copy={copy.services} />
        <WhyKeshSection copy={copy.why} />
        <ContactSection copy={copy.contact} lang={lang} />
      </main>
      <Footer copy={copy} />
    </>
  );
}
