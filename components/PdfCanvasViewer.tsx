"use client";

import * as React from "react";

interface PdfCanvasViewerProps {
  url: string;
  mode: "thumbnail" | "full";
}

/**
 * Renders either page 1 (thumbnail mode) or all pages (full mode) of a PDF
 * onto HTML canvases using the unbundled pdfjs-dist legacy runtime in /public.
 */
export default function PdfCanvasViewer({ url, mode }: PdfCanvasViewerProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [loading, setLoading] = React.useState(true);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  React.useEffect(() => {
    let cancelled = false;

    async function renderPdf() {
      const container = containerRef.current;
      if (!container) return;

      setLoading(true);
      setErrorMessage(null);

      try {
        // Bypass Next.js bundler so pdf.min.mjs loads directly as a browser ESM module
        const loadPdfJs = new Function('return import("/pdf.min.mjs")') as () => Promise<
          typeof import("pdfjs-dist")
        >;
        const pdfjs = await loadPdfJs();
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const buffer = await response.arrayBuffer();
        if (cancelled) return;

        const loadingTask = pdfjs.getDocument({
          data: new Uint8Array(buffer),
        });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        container.innerHTML = "";

        const totalPages = mode === "thumbnail" ? 1 : pdf.numPages;
        const scale = mode === "thumbnail" ? 1.2 : 1.8;

        for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
          const page = await pdf.getPage(pageNumber);
          if (cancelled) return;

          const viewport = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d");
          if (!context) continue;

          canvas.width = viewport.width;
          canvas.height = viewport.height;
          canvas.className =
            mode === "thumbnail"
              ? "w-full h-auto block transition-transform duration-500 group-hover:scale-105"
              : "w-full h-auto block shadow-lg bg-white";

          await page.render({
            canvas,
            canvasContext: context,
            viewport,
          }).promise;

          if (cancelled) return;
          container.appendChild(canvas);
        }

        setLoading(false);
      } catch (err) {
        console.error("Failed to render PDF:", url, err);
        if (!cancelled) {
          setErrorMessage(
            err instanceof Error ? err.message : "Failed to load PDF"
          );
          setLoading(false);
        }
      }
    }

    renderPdf();

    return () => {
      cancelled = true;
    };
  }, [url, mode]);

  return (
    <div className="relative w-full">
      {loading && (
        <div className="flex items-center justify-center py-16 text-sm font-medium text-gray-500">
          Loading...
        </div>
      )}
      {errorMessage && (
        <div className="flex items-center justify-center p-4 text-center text-xs font-medium text-red-500">
          Failed to load PDF: {errorMessage}
        </div>
      )}
      <div
        ref={containerRef}
        className={mode === "full" ? "flex flex-col gap-6 w-full" : "w-full"}
      />
    </div>
  );
}
