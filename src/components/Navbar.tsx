"use client";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const menus = [
    { name: "Beranda", id: "home" },
    { name: "Tentang Kami", id: "about" },
    { name: "Layanan", id: "services" },
    { name: "Mengapa KESH", id: "why" },
    { name: "Kontak", id: "contact" },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header
      className="fixed top-0 left-0 w-full z-50 border-b border-[#F3F4F6] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
      style={{
        background: "linear-gradient(90deg, #004833 0%, #FFFFFF 30%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto flex items-center justify-between px-[20px] py-4 sm:px-6">
        {/* Logo & Title */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scrollTo("home")}
        >
          <Image
            src="https://storage.googleapis.com/kesh-storage/logo/kesh-logo-transparent.png"
            alt="KESH Logo"
            width={32}
            height={32}
            className="object-contain"
          />
          <span className="text-white font-semibold hidden sm:inline">KESH Indonesia</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 text-[#1F2937] font-medium text-xs">
          {menus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => scrollTo(menu.id)}
              className="hover:text-[#004833] transition-colors"
            >
              {menu.name}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white shadow-md flex flex-col items-center py-3 gap-3">
          {menus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => scrollTo(menu.id)}
              className="text-gray-700 hover:text-[#004833]"
            >
              {menu.name}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
