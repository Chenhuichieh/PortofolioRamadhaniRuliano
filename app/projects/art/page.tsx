"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

// Array data gambar
// SILAHKAN EDIT JUDUL, DESKRIPSI, DAN TANGGAL DI BAWAH INI
const artData = [
  {
    src: "/Digital Art/new artstyle unlocked.png",
    title: "new artstyle unlocked", // Edit judul di baris ini
    description: "personal work",   // Edit deskripsi (di dalam kotak hitam) di baris ini
    date: "2026.08.07",             // Edit tanggal di baris ini
  },
  {
    src: "/Digital Art/Aka66.png",
    title: "aka66",                 // Edit judul di baris ini
    description: "personal work",   // Edit deskripsi (di dalam kotak hitam) di baris ini
    date: "2026.08.03",             // Edit tanggal di baris ini
  },
  {
    src: "/Digital Art/l333ain.png",
    title: "l333ain",               // Edit judul di baris ini
    description: "personal work",   // Edit deskripsi (di dalam kotak hitam) di baris ini
    date: "2026.08.07",             // Edit tanggal di baris ini
  },
  {
    src: "/Digital Art/Heroine Arus.png",
    title: "Heroine Arus",
    description: "personal work",
    date: "2026.12.11",
  },
  {
    src: "/Digital Art/Rotti.png",
    title: "Rotti",
    description: "personal work",
    date: "2026.12.11",
  }
];

export default function ArtPage() {
  const [selectedArt, setSelectedArt] = useState<typeof artData[0] | null>(null);

  return (
    <main className="flex-grow bg-[#0C479D] min-h-screen pt-[120px] px-[5%] md:px-[8%] pb-20 relative">
      <div className="w-full mb-8 relative z-30" style={{ marginBottom: "2rem" }}>
        <Link href="/" className="inline-flex items-center bg-white text-[#0C479D] px-4 py-2 font-bold hover:bg-gray-100 text-lg transition-colors shadow-md">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back
        </Link>
      </div>
      <div className="relative inline-block mb-12">
        {/* Light blue rectangle behind text */}
        <div 
          className="absolute z-0 bg-[#9BB9EB]" 
          style={{
            top: '35%',
            bottom: '25%',
            left: '-2%',
            right: '-5%',
          }}
        />
        <h1 className="relative z-10 text-white text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight py-4">
          Digital Art
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 mt-8 max-w-7xl mx-auto border-2 border-white/20">
        {artData.map((art, index) => (
          <div 
            key={index} 
            className="relative aspect-square overflow-hidden group cursor-pointer"
            onClick={() => setSelectedArt(art)}
          >
            <Image 
              src={art.src} 
              alt={art.title} 
              fill 
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>

      {/* Modal Preview */}
      {selectedArt && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#9BB9EB] w-full max-w-6xl h-full max-h-[85vh] flex flex-col md:flex-row relative shadow-2xl">
            {/* Tombol Close */}
            <button 
              onClick={() => setSelectedArt(null)}
              className="absolute top-4 right-4 z-10 p-2 hover:bg-black/10 rounded-full transition-colors"
            >
              <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Bagian Kiri: Gambar */}
            <div className="w-full md:w-2/3 h-[50vh] md:h-full relative bg-black/5">
              <Image 
                src={selectedArt.src} 
                alt={selectedArt.title} 
                fill 
                className="object-contain"
              />
            </div>

            {/* Bagian Kanan: Info (Judul, Deskripsi Kotak Hitam, Tanggal) */}
            <div className="w-full md:w-1/3 p-6 md:p-12 flex flex-col justify-start pt-12 md:pt-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-black tracking-tighter leading-none mb-1">
                {selectedArt.title}
              </h2>
              <div>
                <div className="bg-black text-[#9BB9EB] px-2 py-0.5 text-sm md:text-base font-bold inline-block mb-1">
                  {selectedArt.description}
                </div>
              </div>
              <p className="text-black text-xs md:text-sm font-bold">
                {selectedArt.date}
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
