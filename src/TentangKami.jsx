import React, { useState } from "react";

// IMPORT GAMBAR DARI ASSETS
import gambar1 from "./assets/gambar1.png";
import gambar2 from "./assets/gambar2.png";
import gambar3 from "./assets/gambar3.png";
import gambar4 from "./assets/gambar4.png";
import geo from "./assets/geo.jpg";
import tw from "./assets/tw.jpg";
import seis from "./assets/seis.jpg";

const socialIcons = [
  { label: "WhatsApp", path: "M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 24l6.304-1.654A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm6.186 16.638c-.26.733-1.495 1.369-2.066 1.454-.513.077-1.161.109-1.873-.118-.432-.136-.985-.32-1.694-.625-2.981-1.287-4.928-4.29-5.077-4.487-.148-.198-1.213-1.612-1.213-3.074 0-1.463.768-2.182 1.04-2.479.272-.298.594-.372.792-.372.199 0 .397.002.57.01.182.01.427-.069.669.51.247.595.841 2.058.916 2.207.075.149.124.322.025.52-.1.199-.149.323-.298.497-.148.173-.312.387-.446.52-.148.148-.303.309-.13.606.173.298.77 1.27 1.653 2.059 1.135 1.012 2.093 1.325 2.39 1.475.297.148.471.124.644-.075.173-.198.743-.867.94-1.164.199-.298.397-.249.67-.15.272.1 1.733.818 2.03.967.298.149.496.223.57.347.075.124.075.719-.185 1.452z" },
  { label: "YouTube", path: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
  { label: "Facebook", path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
  { label: "Twitter", path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153zM17.61 20.644h2.039L6.486 3.24H4.298L17.61 20.644z" } 
];

const serviceCards = [
  {
    id: 0,
    title: "Seismologi Teknik",
    desc: "BMKG melalui layanan Seismologi Teknik berperan dalam penyediaan data, analisis, dan informasi kegempaan untuk mendukung keselamatan masyarakat serta pembangunan infrastruktur yang tangguh terhadap gempa bumi. Layanan ini mencakup pengamatan aktivitas seismik, analisis karakteristik getaran tanah, serta penyediaan parameter seismik untuk perencanaan bangunan dan mitigasi bencana di Indonesia",
    img: seis
  },
  {
    id: 1,
    title: "Geofisika Potensial",
    desc: "Layanan Geofisika Potensial berfokus pada pengamatan dan analisis medan gravitasi, geomagnet, serta metode geofisika lainnya guna mendukung eksplorasi sumber daya alam, penelitian kebumian, dan pengembangan wilayah.",
    img: geo
  },
  {
    id: 2,
    title: "Tanda Waktu",
    desc: "Layanan Tanda Waktu menyediakan waktu standar resmi nasional yang akurat dan terpercaya untuk mendukung sinkronisasi sistem telekomunikasi, transportasi, industri, serta berbagai kebutuhan operasional lainnya.",
    img: tw
  },
];

const galleryPhotos = [
  { id: 1, src: gambar3, span: "col-span-1" },
  { id: 2, src: gambar4, span: "col-span-2" },
  { id: 3, src: gambar1, span: "col-span-2" },
  { id: 4, src: gambar2, span: "col-span-1" },
];

export default function TentangKami() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="bg-[#F2F5F9] rounded-t-[96px] py-24 px-10 lg:px-24 font-sans relative overflow-visible">

      {/* Tombol kiri */}
      <button
        className="absolute left-2 lg:left-6 top-[55%] -translate-y-1/2 w-16 h-16 rounded-full bg-[#1a2be2] text-white flex items-center justify-center shadow-2xl z-50 hover:scale-110 active:scale-95 transition-all font-bold text-3xl cursor-pointer"
        onClick={() => console.log("Prev")}
      >
      <svg
  width="26"
  height="26"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2.5"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <line x1="19" y1="12" x2="5" y2="12" />
  <polyline points="12 19 5 12 12 5" />
</svg>
      </button>

      {/* Tombol kanan */}
      <button
        className="absolute right-2 lg:right-6 top-[55%] -translate-y-1/2 w-16 h-16 rounded-full bg-[#1a2be2] text-white flex items-center justify-center shadow-2xl z-50 hover:scale-110 active:scale-95 transition-all font-bold text-3xl cursor-pointer"
        onClick={() => console.log("Next")}
      >
       <svg
  width="26"
  height="26"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2.5"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <line x1="5" y1="12" x2="19" y2="12" />
  <polyline points="12 5 19 12 12 19" />
</svg>
      </button>

      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start relative">

        {/* KOLOM KIRI */}
        <div className="flex flex-col relative">
          <h2 className="text-[42px] font-bold text-[#0F172A] mb-5">
            Tentang Kami
          </h2>

          <p className="text-[#0F172A] opacity-80 mb-8 leading-relaxed max-w-[500px]">
           Direktorat Seismologi Teknik, Geofisika Potensial, dan Tanda Waktu

BMKG melalui Direktorat Seismologi Teknik, Geofisika Potensial, dan Tanda Waktu memiliki tugas melaksanakan pengelolaan, pengamatan, analisis, serta pelayanan informasi di bidang seismologi teknik, geofisika potensial, dan tanda waktu. Direktorat ini berperan dalam mendukung keselamatan masyarakat, pembangunan nasional, penelitian kebumian, eksplorasi sumber daya, serta penyediaan waktu standar resmi nasional yang akurat dan terpercaya di Indonesia.

Seismologi Teknik

Menyediakan data dan analisis kegempaan untuk mendukung perencanaan infrastruktur tahan gempa, mitigasi risiko bencana, serta kajian karakteristik getaran tanah.

Geofisika Potensial

Menyelenggarakan pengamatan dan analisis medan gravitasi, geomagnet, dan metode geofisika lainnya untuk mendukung penelitian kebumian serta eksplorasi sumber daya alam.

Tanda Waktu

Menyediakan layanan waktu standar resmi nasional guna mendukung sinkronisasi sistem telekomunikasi, transportasi, industri, dan kebutuhan operasional lainnya.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mb-10">
            {socialIcons.map((s) => (
              <div
                key={s.label}
                className="cursor-pointer hover:scale-110 transition-transform text-[#1a1acc]"
              >
                <svg viewBox="0 0 24 24" width={22} height={22} fill="currentColor">
                  <path d={s.path} />
                </svg>
              </div>
            ))}
          </div>

          {/* Gallery */}
          <div className="grid grid-cols-3 grid-rows-[160px_160px] gap-[15px] max-w-[500px]">
            {galleryPhotos.map((photo) => (
              <div
                key={photo.id}
                className={`${photo.span} rounded-[24px] overflow-hidden shadow-md bg-white border border-white/50 group`}
              >
                <img
                  src={photo.src}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  alt="Gallery"
                />
              </div>
            ))}
          </div>

        </div>

        {/* KOLOM KANAN */}
        <div className="flex flex-col gap-6 w-full">

          <div className="flex gap-8 items-stretch">

            {/* Stepper */}
            <div className="flex flex-col items-center py-6 w-4 shrink-0">
              {serviceCards.map((_, idx) => (
                <React.Fragment key={idx}>
                  <div
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      activeStep === idx
                        ? "bg-[#5b8ed6] ring-4 ring-blue-100"
                        : "border border-gray-400"
                    }`}
                  />
                  {idx < serviceCards.length - 1 && (
                    <div
                      className="w-[2px] flex-1 my-2"
                      style={{
                        background:
                          "repeating-linear-gradient(to bottom, #d0d0d0 0px, #d0d0d0 6px, transparent 6px, transparent 11px)"
                      }}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Cards */}
            <div className="flex flex-col gap-5 flex-1">
              {serviceCards.map((card) => (
                <div
                  key={card.id}
                  onClick={() => setActiveStep(card.id)}
                  className={`flex rounded-[32px] overflow-hidden h-[158px] transition-all cursor-pointer border ${
                    activeStep === card.id
                      ? "bg-[#E8EEF8] border-transparent shadow-sm"
                      : "bg-white border-transparent shadow-sm"
                  }`}
                >
                  <div className="p-3 w-[220px] shrink-0">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="w-full h-full object-cover rounded-[24px]"
                    />
                  </div>

                  <div className="flex flex-col justify-center p-5 pr-8">
                    <h4 className="font-bold text-[#0F172A] mb-1">
                      {card.title}
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                      {card.desc}
                    </p>
                  </div>

                </div>
              ))}
            </div>

          </div>

          {/* Dot bawah */}
          <div className="flex justify-end gap-2.5 pr-6 mt-2">
            {serviceCards.map((_, idx) => (
              <div
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`cursor-pointer transition-all duration-300 rounded-full w-2.5 h-2.5 ${
                  activeStep === idx
                    ? "bg-[#1a3a8a] scale-125"
                    : "bg-gray-300"
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}