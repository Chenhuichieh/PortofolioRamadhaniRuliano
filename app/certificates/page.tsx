"use client";

import Link from "next/link";
import { useState } from "react";
import PdfCanvasViewer from "../../components/PdfCanvasViewer";

const certificateFiles = [
  "944_Ramadhani Ruliano.pdf",
  "Ramadhani Ruliano .pdf",
  "Ramadhani Ruliano (1).pdf",
  "Ramadhani Ruliano ww.pdf",
  "Ramadhani Ruliano.pdf",
];

export default function CertificatesPage() {
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(
    null
  );

  return (
    <main className="flex-grow bg-[#0C479D] min-h-screen pt-[120px] px-[5%] md:px-[8%] pb-20 relative">
      <div className="w-full mb-8 relative z-30" style={{ marginBottom: "2rem" }}>
        <Link
          href="/"
          className="inline-flex items-center bg-white text-[#0C479D] px-4 py-2 font-bold hover:bg-gray-100 text-lg transition-colors shadow-md"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back
        </Link>
      </div>

      <div className="relative inline-block mb-12">
        <div
          className="absolute z-0 bg-[#9BB9EB]"
          style={{
            top: "35%",
            bottom: "25%",
            left: "-2%",
            right: "-5%",
          }}
        />
        <h1 className="relative z-10 text-white text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight py-4">
          Certificates
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 max-w-7xl mx-auto items-start">
        {certificateFiles.map((file) => (
          <div
            key={file}
            className="relative overflow-hidden group cursor-pointer border-2 border-white/20 shadow-lg bg-white"
            onClick={() => setSelectedCertificate(file)}
          >
            <PdfCanvasViewer
              url={`/api/certificate?file=${encodeURIComponent(file)}&t=cert`}
              mode="thumbnail"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-[#0C479D]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <svg
                className="w-12 h-12 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {selectedCertificate && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="bg-[#9BB9EB] w-full max-w-5xl max-h-[90vh] flex flex-col relative shadow-2xl"
            style={{ padding: "1.5rem" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCertificate(null)}
              className="absolute top-3 right-3 z-20 p-2 bg-white/80 hover:bg-white rounded-full transition-colors cursor-pointer"
              aria-label="Close"
            >
              <svg
                className="w-6 h-6 text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="3"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="overflow-y-auto w-full flex-1 pr-1">
              <PdfCanvasViewer
                url={`/api/certificate?file=${encodeURIComponent(selectedCertificate)}&t=cert`}
                mode="full"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
