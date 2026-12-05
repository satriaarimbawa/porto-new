"use client";

import { useEffect, useState } from "react";

export default function HeroBrowserPreview() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const onScroll = () => {
      setScrollY(Math.min(window.scrollY, 320));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smoothly straighten from -1.5deg to 0deg as the user scrolls down
  const progress = scrollY / 320;
  const rotateDeg = -1.5 + progress * 1.5;
  const translateY = progress * -10;

  return (
    <div
      style={{
        transform: `rotate(${rotateDeg.toFixed(2)}deg) translateY(${translateY.toFixed(1)}px)`,
      }}
      className="relative mx-auto -mt-6 max-w-xl rounded-2xl border border-[#111318]/15 bg-white shadow-2xl transition-transform duration-150 ease-out hover:rotate-0 sm:-mt-14"
    >
      {/* Browser Top Bar */}
      <div className="flex items-center justify-between border-b border-[#111318]/10 bg-[#eceae2]/70 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#111318]/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#111318]/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#111318]/20" />
        </div>
        <div className="rounded-full bg-white px-3 py-0.5 font-mono text-[11px] text-[#525866]">
          sedetik.app / laporan-realtime
        </div>
        <span className="font-mono text-[10px] font-semibold text-[#1d4ed8]">
          LIVE DEMO
        </span>
      </div>

      {/* Browser Preview Body */}
      <div className="grid grid-cols-3 gap-3 p-4 sm:p-5">
        <div className="col-span-2 rounded-xl bg-[#111318] p-4 text-white">
          <p className="font-mono text-[10px] text-[#93c5fd]">
            PROYEK UNGGULAN · 01
          </p>
          <p className="mt-1 text-base font-bold sm:text-lg">
            Sedetik — Realtime Reporting
          </p>
          <p className="mt-1 text-xs leading-relaxed text-white/70">
            Validasi aturan operator otomatis & penyusunan dokumen laporan dalam
            hitungan detik.
          </p>
        </div>
        <div className="flex flex-col justify-between rounded-xl border border-[#111318]/10 bg-[#f6f5f1] p-3.5">
          <span className="font-mono text-[10px] font-semibold text-[#525866]">
            EFISIENSI
          </span>
          <div>
            <p className="text-xl font-extrabold tracking-tight text-[#1d4ed8]">
              1-Klik
            </p>
            <p className="font-mono text-[10px] text-[#525866]">
              Auto-Dokumen
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
