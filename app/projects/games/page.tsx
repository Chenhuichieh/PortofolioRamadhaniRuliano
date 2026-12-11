"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

// Array data game
// SILAHKAN EDIT JUDUL, DESKRIPSI, TANGGAL, DAN YOUTUBE ID DI BAWAH INI
const gameData = [
  {
    src: "/Game/Sierra.png",
    youtubeId: "vZgY5szEe2k",       // Edit ID YouTube di baris ini (contoh ID dari https://www.youtube.com/watch?v=dQw4w9WgXcQ)
    title: "Sierra",          // Edit judul di baris ini
    description: "personal work",   // Edit deskripsi di baris ini
    date: "2026.08.07",             // Edit tanggal di baris ini
  },
  {
    src: "/Game/Arus.png",
    youtubeId: "uYpYAaK28GI",       // Edit ID YouTube di baris ini
    title: "Arus: The Great Tide",          // Edit judul di baris ini
    description: "personal work",   // Edit deskripsi di baris ini
    date: "2026.08.07",             // Edit tanggal di baris ini
  },
  {
    src: "/Game/VR Drum.png",
    youtubeId: "9xVjrXWVAig",       // Edit ID YouTube di baris ini
    title: "VR Drm",          // Edit judul di baris ini
    description: "personal work",   // Edit deskripsi di baris ini
    date: "2026.08.07",             // Edit tanggal di baris ini
  },
  {
    src: "https://img.youtube.com/vi/DgUHGdblCDk/hqdefault.jpg",
    youtubeId: "DgUHGdblCDk",
    title: "Longwall Sherare VR Simulation",
    description: "project bersama dosen untuk perusahaan tambang",
    date: "2026.12.11",
  },
  {
    src: "https://img.youtube.com/vi/gjPQcKOtGac/hqdefault.jpg",
    youtubeId: "gjPQcKOtGac",
    title: "Test UI Arknights (Unity)",
    description: "personal work",
    date: "2026.12.11",
  }
];

export default function GamePage() {
  const [selectedGame, setSelectedGame] = useState<typeof gameData[0] | null>(null);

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
          Games & Interactive
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 max-w-7xl mx-auto">
        {gameData.map((game, index) => (
          <div
            key={index}
            className="group cursor-pointer flex flex-col"
            onClick={() => setSelectedGame(game)}
          >
            <div className="relative aspect-video overflow-hidden border-2 border-white/20 shadow-lg bg-black/20">
              <Image
                src={game.src}
                alt={game.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Play button overlay icon */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
            <h3
              className="text-white font-bold text-lg md:text-xl tracking-tight group-hover:text-[#9BB9EB] transition-colors"
              style={{ marginTop: "0.75rem" }}
            >
              {game.title}
            </h3>
          </div>
        ))}
      </div>

      {/* Modal Preview */}
      {selectedGame && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#9BB9EB] w-full max-w-6xl h-full max-h-[85vh] flex flex-col md:flex-row relative shadow-2xl">
            {/* Tombol Close */}
            <button
              onClick={() => setSelectedGame(null)}
              className="absolute top-4 right-4 z-10 p-2 hover:bg-black/10 rounded-full transition-colors"
            >
              <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Bagian Kiri: Video Youtube */}
            <div className="w-full md:w-2/3 h-[40vh] md:h-full relative bg-black">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${selectedGame.youtubeId}?autoplay=1`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            {/* Bagian Kanan: Info (Judul, Deskripsi Kotak Hitam, Tanggal) */}
            <div className="w-full md:w-1/3 p-6 md:p-12 flex flex-col justify-start pt-12 md:pt-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-black tracking-tighter leading-none mb-1">
                {selectedGame.title}
              </h2>
              <div>
                <div className="bg-black text-[#9BB9EB] px-2 py-0.5 text-sm md:text-base font-bold inline-block mb-1">
                  {selectedGame.description}
                </div>
              </div>
              <p className="text-black text-xs md:text-sm font-bold">
                {selectedGame.date}
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
