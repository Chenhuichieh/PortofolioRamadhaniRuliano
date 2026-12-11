"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

// Array data software
// SILAHKAN EDIT JUDUL, DESKRIPSI, TANGGAL, DAN URL WEBSITE DI BAWAH INI
const softwareData = [
  {
    src: "/Software/Fundbiz.png",
    previewSrc: "/Software/Fundbiz.png",
    title: "Fundbiz",               // Edit judul di baris ini
    description: "personal work",   // Edit deskripsi di baris ini
    date: "2026.08.07",             // Edit tanggal di baris ini
    websiteUrl: "https://example.com", // Edit link website di baris ini
    fullDescription: "Platform Jual Beli Untuk Membantu Pengumpulan Dana UKM", // Edit deskripsi lengkap di baris ini
  },
  {
    src: "/Software/PBLHub.jpeg",
    previewSrc: "/Software/PBLHub.jpeg",
    title: "PBLHub",                // Edit judul di baris ini
    description: "personal work",   // Edit deskripsi di baris ini
    date: "2026.08.07",             // Edit tanggal di baris ini
    websiteUrl: "https://example.com", // Edit link website di baris ini
    fullDescription: "WEB untuk membantuk Penugasan PBL di kampus untuk mempermudah mahasiswa dan dosen", // Edit deskripsi lengkap di baris ini
  },
  {
    src: "/Software/Polaris.jpg",
    previewSrc: "/Software/Poster Polaris/Poster Polaris.jpg",
    title: "Polaris",               // Edit judul di baris ini
    description: "personal work",   // Edit deskripsi di baris ini
    date: "2026.08.07",             // Edit tanggal di baris ini
    websiteUrl: "https://example.com", // Edit link website di baris ini
    fullDescription: "PBL Hub Versi Aplikasi", // Edit deskripsi lengkap di baris ini
  },
  {
    src: "/Software/DoQuest.png",
    previewSrc: "/Software/DoQuest.png",
    title: "DoQuest",
    description: "personal work",
    date: "2026.12.11",
    websiteUrl: "https://drive.google.com/drive/folders/1NO70zTRwwzKp3EmsGtbMrDUKhNObT3GL",
    fullDescription: "Project untuk Lomba,, DoQuest Adalah sebuah web untuk membantu kita mengatur kegiatan kita (To-DoList) tapi dengan pendekatan Game",
  }
];

export default function SoftwarePage() {
  const [selectedSoftware, setSelectedSoftware] = useState<typeof softwareData[0] | null>(null);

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
          Software & Web
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 max-w-7xl mx-auto">
        {softwareData.map((software, index) => (
          <div
            key={index}
            className="group cursor-pointer flex flex-col"
            onClick={() => setSelectedSoftware(software)}
          >
            <div className="relative aspect-video overflow-hidden border-2 border-white/20 shadow-lg bg-black/20">
              <Image
                src={software.src}
                alt={software.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* View Icon overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-[#0C479D]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
            </div>
            <h3
              className="text-white font-bold text-lg md:text-xl tracking-tight group-hover:text-[#9BB9EB] transition-colors"
              style={{ marginTop: "0.75rem" }}
            >
              {software.title}
            </h3>
          </div>
        ))}
      </div>

      {/* Modal Preview */}
      {selectedSoftware && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#9BB9EB] w-full max-w-6xl h-full max-h-[85vh] flex flex-col md:flex-row relative shadow-2xl">
            {/* Tombol Close */}
            <button
              onClick={() => setSelectedSoftware(null)}
              className="absolute top-4 right-4 z-10 p-2 hover:bg-black/10 rounded-full transition-colors"
            >
              <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Bagian Kiri: Mockup Browser */}
            <div className="w-full md:w-2/3 h-[45vh] md:h-full relative bg-[#E2E8F0] flex flex-col shadow-inner">
              {/* Browser Header */}
              <div className="h-10 bg-[#CBD5E1] w-full flex items-center px-4 gap-2 flex-shrink-0">
                <div className="w-3 h-3 rounded-full bg-[#EF4444]"></div>
                <div className="w-3 h-3 rounded-full bg-[#F59E0B]"></div>
                <div className="w-3 h-3 rounded-full bg-[#10B981]"></div>
                <div className="ml-4 bg-white/50 h-6 flex-grow max-w-md rounded-md flex items-center px-3 text-xs text-gray-700 font-mono truncate">
                  {selectedSoftware.websiteUrl}
                </div>
              </div>
              {/* Browser Content */}
              <div className="relative flex-grow bg-white">
                <Image
                  src={selectedSoftware.previewSrc || selectedSoftware.src}
                  alt={selectedSoftware.title}
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* Bagian Kanan: Info */}
            <div className="w-full md:w-1/3 p-6 md:p-12 flex flex-col justify-start pt-12 md:pt-16 max-h-[85vh] overflow-y-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-black tracking-tighter leading-none mb-1">
                {selectedSoftware.title}
              </h2>
              <div>
                <div className="bg-black text-[#9BB9EB] px-2 py-0.5 text-sm md:text-base font-bold inline-block mb-1">
                  {selectedSoftware.description}
                </div>
              </div>
              <p className="text-black text-xs md:text-sm font-bold mb-6">
                {selectedSoftware.date}
              </p>

              <a
                href={selectedSoftware.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#0C479D] text-white px-6 py-3 font-bold hover:bg-[#083375] transition-colors shadow-md w-fit mb-8 shrink-0"
              >
                Visit Website
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>

              {/* Deskripsi Lengkap Proyek */}
              <div className="text-black/80 text-sm md:text-base leading-relaxed border-t-2 border-black/10 pt-6 mt-auto">
                {selectedSoftware.fullDescription}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
