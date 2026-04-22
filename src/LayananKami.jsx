import React, { useState } from "react";

const LayananKami = () => {
  const [activeTab, setActiveTab] = useState("Seismologi Teknik");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Umum");

  // SLIDER
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 5;

  const tabs = [
    "Seismologi Teknik",
    "Geofisika Potensial",
    "Tanda Waktu"
  ];

  // ===============================
  // DATA PRODUK
  // ===============================

  const productsData = {

    "Seismologi Teknik": [
      {
        name: "Shakemap Model (DGT)",
        sub: "Informasi peta guncangan berbasis model",
        img: "src/assets/SMDGT.png",
        category: "Umum"
      },
      {
        name: "Shakemap Corrected",
        sub: "Informasi peta guncangan berbasis instrument",
        img: "src/assets/shakemap.png",
        category: "Umum"
      },
      {
        name: "Analisisi SHM Gedung BMKG",
        sub: "Informasi report dampak gempa terhadap struktur bangunan yang direkam oleh instrument pada bangunan",
        img: "src/assets/SHM.jpg",
        category: "Umum"
      },
      {
        name: "Analisisi Scenario Shakemap",
        sub: "Informasi worst case scenario dari sumber gempa",
        img: "src/assets/SMScenario.jpg",
        category: "Khusus"
      },
      {
        name: "Desain & Spektra Akselerasi Gempa bumi",
        sub: "Informasi potensi dampak gempa terhadap struktur bangunan",
        img: "src/assets/dsignspek.jpeg",
        category: "Khusus"
      },
      {
        name: "Jasa survey dan analisis mikrozonasi khusus",
        sub: "Jasa dan analisis pemetaan wilayah berdasarkan aspek bahaya gempa dari sisi soil properties pada skala mikro berdasarkan permintaan lokasi tertentu",
        img: "src/assets/jasamikro.jpg",
        category: "Khusus"
      }
    ],

    "Geofisika Potensial": [
      {
        name: "Informasi Baseline Magnet Bumi ",
        sub: "Informasi jaringan stasiun magnet bumi baseline yang digunakan oleh BMKG",
        img: "src/assets/baseline.png",
        category: "Umum"
      },
      {
        name: "Informasi Badai Magnet Bumi",
        sub: "Informasi indeks K magnet bumi untuk mengukur tingkat gangguan pada medan magnet bumi ",
        img: "src/assets/magnet.png",
        category: "Umum"
      },
      {
        name: "Informasi True North",
        sub: " titik referensi arah yang digunakan sebagai acuan absolut untuk menentukan azimuth, terutama dalam pengamatan kemagnetan bumi dan penentuan posisi astronomis (seperti pengamatan hilal).",
        img: "src/assets/truenorth.png",
        category: "Khusus"
      },
      {
        name: "Informasi Kerawanan Petir/ IKL",
        sub: "layanan informasi yang menyajikan tingkat potensi atau kerawanan terjadinya sambaran petir pada suatu wilayah dalam periode tertentu",
        img: "src/assets/kerawanan.png",
        category: "Khusus"
      }
    ],

    "Tanda Waktu": [
      {
        name: "Informasi Prakiraan Hilal setiap awal Bulan Hijriyah",
        sub: "Informasi prakiraan hilal setiap awal bulan hijriyah ",
        img: "src/assets/hilal.png",
        category: "Umum"
      },
      {
        name: " Timestamp for Production Channel Services/TPCS)",
        sub: "Menampilkan Jam diwilayah kota/kabupaten yang diinginkan",
        img: "src/assets/jam.png",
        category: "Khusus"
      }
    ]
  };

  // ===============================
  // FILTER
  // ===============================

  const products =
    selectedCategory === "Semua"
      ? productsData[activeTab]
      : productsData[activeTab].filter(
          (item) => item.category === selectedCategory
        );

  // ===============================
  // PANAH SLIDER
  // ===============================

  const handleNext = () => {
    if (startIndex + itemsPerPage < products.length) {
      setStartIndex(startIndex + itemsPerPage);
    } else {
      setStartIndex(0);
    }
  };

  const handlePrev = () => {
    if (startIndex - itemsPerPage >= 0) {
      setStartIndex(startIndex - itemsPerPage);
    } else {
      setStartIndex(
        Math.max(products.length - itemsPerPage, 0)
      );
    }
  };

  return (
    <section className="bg-white py-20 px-6 md:px-20 font-sans border-t border-gray-100">
      <div className="max-w-[1300px] mx-auto">

        {/* JUDUL */}
        <h2 className="text-[28px] font-bold text-[#0F172A] mb-6">
          Pelayanan Kami
        </h2>
        {/* DESKRIPSI */}
<p className="text-gray-600 text-base mb-8 max-w-3xl leading-relaxed">
  Kami adalah lembaga yang menyediakan layanan informasi geofisika,
  seismologi, dan meteorologi dengan data yang akurat dan real-time
  untuk mendukung kebutuhan masyarakat dan instansi terkait.
</p>

        {/* NAVIGASI */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4">

          {/* TAB */}
          <div className="flex bg-gray-100 p-1.5 rounded-full w-fit border border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setStartIndex(0);
                }}
                className={`px-7 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-[#0000cc] text-white shadow-md"
                    : "text-gray-500 hover:text-[#0000cc]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">

            {/* DROPDOWN */}
            <div className="relative">

              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center justify-between min-w-[130px] px-6 py-2.5 bg-white border-2 border-[#0000cc] rounded-full text-sm text-[#0000cc] font-bold"
              >
                {selectedCategory}

                <svg
                  className={`transition-transform duration-300 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>

              </button>

              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-2xl shadow-2xl z-30 overflow-hidden">

                  <div
                    className="px-5 py-3 hover:bg-blue-50 cursor-pointer"
                    onClick={() => {
                      setSelectedCategory("Umum");
                      setDropdownOpen(false);
                      setStartIndex(0);
                    }}
                  >
                    Umum
                  </div>

                  <div
                    className="px-5 py-3 hover:bg-blue-50 cursor-pointer"
                    onClick={() => {
                      setSelectedCategory("Khusus");
                      setDropdownOpen(false);
                      setStartIndex(0);
                    }}
                  >
                    Khusus
                  </div>

                </div>
              )}

            </div>

         {/* PANAH */}
<div className="flex gap-4">

  {/* KIRI */}
  <button
    onClick={handlePrev}
    className="w-14 h-14 flex items-center justify-center
    rounded-full border border-gray-200
    bg-white text-gray-400
    hover:bg-gray-50 transition-all"
  >
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  </button>

  {/* KANAN */}
  <button
    onClick={handleNext}
    className="w-14 h-14 flex items-center justify-center
    rounded-full bg-[#0000cc]
    text-white hover:bg-blue-800
    shadow-lg transition-all"
  >
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  </button>

</div>

          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">

          {products
            .slice(startIndex, startIndex + itemsPerPage)
            .map((item, index) => (

              <div key={index} className="group">

                <div className="relative w-full h-[180px] rounded-[28px] overflow-hidden bg-gray-50 shadow-sm mb-5">

                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute bottom-5 right-5 w-9 h-9 bg-[#0000cc] rounded-full flex items-center justify-center text-white shadow-xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    →
                  </div>

                </div>

                <div className="px-1 text-center sm:text-left">

                  <h4 className="text-[#0F172A] font-bold text-[15px] mb-1.5">
                    {item.name}
                  </h4>

                  <p className="text-gray-400 text-[12px] leading-relaxed">
                    {item.sub}
                  </p>

                </div>

              </div>

            ))}

        </div>

        {/* LIHAT SEMUA */}
        <div className="flex justify-end mt-4">

          <button
            onClick={() => {
              setSelectedCategory("Semua");
              setStartIndex(0);
            }}
            className="inline-flex items-center gap-2.5 text-[#0000cc] font-bold text-[15px] hover:gap-4 transition-all duration-300"
          >
            Lihat Semua →
          </button>

        </div>

      </div>
    </section>
  );
};

export default LayananKami;