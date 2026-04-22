import React from "react";
import logo from "./assets/Logo_BMKG_2.png";
import bgImage from "./assets/DSC04007.jpg";
import TentangKami from "./TentangKami";
// 1. IMPORT KOMPONEN BARU DI SINI
import LayananKami from "./LayananKami"; 

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className="w-full flex justify-center px-6 py-5">
        <div className="w-full max-w-[1300px] flex items-center justify-between">
          <div className="flex items-center">
            <img src={logo} alt="BMKG Logo" className="w-[60px] object-contain" />
          </div>

          <div className="hidden lg:flex items-center gap-8 text-[15px] text-gray-500 font-medium">
            <a href="#" className="text-gray-900 font-bold">Homepage</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Profil</a>
            <a href="#" className="flex items-center gap-1.5 hover:text-gray-900">Seismologi Teknik</a>
            <a href="#" className="flex items-center gap-1.5 hover:text-gray-900">Geofisika Potensial</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-[#f0f2f5] rounded-full px-4 py-2.5 text-sm w-[220px]">
              <input type="text" placeholder="Cari disini..." className="bg-transparent outline-none w-full" />
            </div>
            <button className="bg-[#0000cc] text-white text-[14px] font-medium px-5 py-2.5 rounded-full hover:bg-blue-800 transition-all shadow-sm">
              Kontak Kami
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="px-6 w-full max-w-[1348px] mx-auto mb-20">
        <div className="relative w-full h-[560px] rounded-[40px] overflow-hidden bg-gray-100 shadow-md">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${bgImage})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10"></div>
          </div>

          {/* TIME BADGE */}
          <div className="absolute top-0 right-0 bg-white rounded-bl-[40px] px-10 py-6 z-20 w-[420px] hidden md:block">
            <div className="flex justify-between text-gray-500 text-[13px] mb-2 font-medium">
              <span>Selasa, 14 April 2026</span>
              <span>WIB</span>
            </div>
            <div className="flex items-center justify-center gap-5 text-[#22c55e] font-semibold text-xl">
              <span>13 : 30 : 32</span>
            </div>
          </div>

          {/* HERO TEXT */}
          <div className="absolute top-1/2 -translate-y-1/2 left-14 z-10 max-w-[650px]">
            <h1 className="text-white text-[56px] font-bold leading-[1.1] mb-6">
              Seismologi Teknik <br />
              Geofisika Potensial <br />
              Tanda Waktu
            </h1>
            <p className="text-gray-200 text-[15px] leading-relaxed max-w-lg">
              Layanan monitoring gempa bumi, potensi sumber daya geofisika, dan ketepatan tanda waktu untuk seluruh wilayah Indonesia.
            </p>
          </div>
        </div>
      </div>

      {/* TENTANG KAMI SECTION */}
      <TentangKami />

      {/* 2. PANGGIL KOMPONEN DI SINI AGAR MUNCUL DI BAWAH TENTANG KAMI */}
      <LayananKami />

    </div>
  );
}