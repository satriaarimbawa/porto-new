"use client";

import { useState } from "react";
import { FEATURED_PROJECT } from "@/data/portfolio";

type PlaygroundTab = "live" | "compare";

export default function SedetikPlayground() {
  const [activeTab, setActiveTab] = useState<PlaygroundTab>("live");

  // Live Component Preview state (Simulator aturan operator & generate laporan)
  const [shiftCode, setShiftCode] = useState("SHIFT-PAGI-01");
  const [note, setNote] = useState(
    "Lalu lintas terpantau lancar, 2 unit lampu lalu lintas telah dicek."
  );
  const [attachmentChecked, setAttachmentChecked] = useState(true);
  const [reportGenerated, setReportGenerated] = useState(false);

  // Before / After Slider state
  const [sliderPos, setSliderPos] = useState(52);

  const ruleShiftValid = shiftCode.trim().length >= 4;
  const ruleNoteValid = note.trim().length >= 15;
  const ruleAttachmentValid = attachmentChecked;
  const allRulesPassed =
    ruleShiftValid && ruleNoteValid && ruleAttachmentValid;

  const handleGenerate = () => {
    if (!allRulesPassed) return;
    setReportGenerated(true);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[#111318]/12 bg-white shadow-sm">
      {/* Top Case Study Header */}
      <div className="border-b border-[#111318]/10 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-[#1d4ed8]">
              {FEATURED_PROJECT.index} · FEATURED CASE STUDY
            </span>
            <span className="rounded-full bg-[#dbeafe] px-3 py-1 font-mono text-[11px] font-medium text-[#1d4ed8]">
              {FEATURED_PROJECT.category}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {FEATURED_PROJECT.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#111318]/12 bg-[#f6f5f1] px-3 py-1 font-mono text-[11px] text-[#525866]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h3 className="text-3xl font-bold tracking-tight text-[#111318] sm:text-4xl">
              {FEATURED_PROJECT.name}
            </h3>
            <p className="mt-1.5 text-base text-[#525866]">
              {FEATURED_PROJECT.tagline}
            </p>
          </div>

          {/* Playground Mode Switcher */}
          <div className="inline-flex rounded-full border border-[#111318]/12 bg-[#f6f5f1] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("live")}
              className={`rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-all ${
                activeTab === "live"
                  ? "bg-[#111318] text-white shadow-xs"
                  : "text-[#525866] hover:text-[#111318]"
              }`}
            >
              Live Component Preview
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("compare")}
              className={`rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-all ${
                activeTab === "compare"
                  ? "bg-[#111318] text-white shadow-xs"
                  : "text-[#525866] hover:text-[#111318]"
              }`}
            >
              Before / After Slider
            </button>
          </div>
        </div>

        {/* Masalah -> Solusi -> Dampak */}
        <div className="mt-7 grid gap-4 border-t border-[#111318]/8 pt-6 md:grid-cols-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525866]">
              01. Masalah
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#111318]/85">
              {FEATURED_PROJECT.problem}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1d4ed8]">
              02. Solusi
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#111318]/85">
              {FEATURED_PROJECT.solution}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10b981]">
              03. Dampak
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#111318]/85">
              {FEATURED_PROJECT.impact}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Playground Area */}
      <div className="bg-[#f6f5f1]/60 p-6 sm:p-8">
        {activeTab === "live" ? (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Interactive Operator Input & Rule Engine */}
            <div className="rounded-2xl border border-[#111318]/10 bg-white p-5 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#111318]/8 pb-3">
                <span className="font-mono text-xs font-semibold text-[#111318]">
                  SIMULASI: INPUT & VALIDASI OPERATOR
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#10b981]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                  Realtime Sync
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#525866]">
                    Kode Shift / Unit
                  </label>
                  <input
                    type="text"
                    value={shiftCode}
                    onChange={(e) => {
                      setShiftCode(e.target.value);
                      setReportGenerated(false);
                    }}
                    placeholder="Contoh: SHIFT-PAGI-01"
                    className="mt-1.5 w-full rounded-xl border border-[#111318]/15 bg-[#f6f5f1] px-3.5 py-2 text-sm text-[#111318] outline-none focus:border-[#1d4ed8]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#525866]">
                    Ringkasan Kejadian / Laporan (min. 15 karakter)
                  </label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => {
                      setNote(e.target.value);
                      setReportGenerated(false);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-[#111318]/15 bg-[#f6f5f1] px-3.5 py-2 text-sm text-[#111318] outline-none focus:border-[#1d4ed8]"
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#111318]">
                  <input
                    type="checkbox"
                    checked={attachmentChecked}
                    onChange={(e) => {
                      setAttachmentChecked(e.target.checked);
                      setReportGenerated(false);
                    }}
                    className="h-4 w-4 accent-[#1d4ed8]"
                  />
                  <span>Checklist verifikasi & lampiran operator lengkap</span>
                </label>

                {/* Live Rule Validator Pills */}
                <div className="rounded-xl bg-[#f6f5f1] p-3.5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525866]">
                    Aturan Sistem Otomatis
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <RuleBadge
                      passed={ruleShiftValid}
                      label="Kode Shift ≥ 4 karakter"
                    />
                    <RuleBadge
                      passed={ruleNoteValid}
                      label="Catatan ≥ 15 karakter"
                    />
                    <RuleBadge
                      passed={ruleAttachmentValid}
                      label="Verifikasi Checklist"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={!allRulesPassed}
                  className={`w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                    allRulesPassed
                      ? "bg-[#111318] text-white hover:bg-[#1d4ed8]"
                      : "cursor-not-allowed bg-[#111318]/15 text-[#525866]"
                  }`}
                >
                  {allRulesPassed
                    ? "Generate Dokumen Laporan Instan →"
                    : "Lengkapi aturan operator di atas terlebih dahulu"}
                </button>
              </div>
            </div>

            {/* Right: Instant Report Output Preview */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#111318]/10 bg-[#111318] p-5 text-white lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-xs text-white/70">
                    OUTPUT DOKUMEN · SEDETIK
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-[#dbeafe]">
                    {reportGenerated ? "SIAP UNDUH" : "LIVE PREVIEW"}
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-[#1a1d24] p-4 font-mono text-xs leading-relaxed">
                  <p className="text-white/50">
                    # LAPORAN OPERASIONAL REAL-TIME
                  </p>
                  <p className="mt-2 text-white">
                    Unit / Shift :{" "}
                    <span className="text-[#93c5fd]">
                      {shiftCode || "—"}
                    </span>
                  </p>
                  <p className="mt-1 text-white">
                    Validasi     :{" "}
                    <span
                      className={
                        allRulesPassed ? "text-[#34d399]" : "text-amber-300"
                      }
                    >
                      {allRulesPassed
                        ? "LOLOS (3/3 Aturan Terpenuhi)"
                        : "MENUNGGU VALIDASI"}
                    </span>
                  </p>
                  <p className="mt-3 text-white/70">Ringkasan:</p>
                  <p className="mt-1 text-white/90">
                    {note || "Belum ada catatan laporan."}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3.5">
                <p className="font-mono text-[11px] text-white/60">
                  {reportGenerated
                    ? "✓ Dokumen laporan tersusun otomatis."
                    : "Coba ubah teks atau klik tombol Generate di sebelah kiri."}
                </p>
                <p className="mt-1 text-xs font-medium text-[#93c5fd]">
                  Estimasi hemat waktu: penyusunan dokumen dipangkas dari proses
                  manual menjadi hitungan detik.
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Before / After Draggable Comparison Slider */
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs text-[#525866]">
                Geser pemisah ke kiri/kanan untuk membandingkan alur lama vs
                sistem Sedetik. *(Nantinya bisa langsung diganti dengan screenshot
                asli)*
              </p>
              <span className="font-mono text-xs font-semibold text-[#1d4ed8]">
                {sliderPos}%
              </span>
            </div>

            <div className="relative h-72 w-full select-none overflow-hidden rounded-2xl border border-[#111318]/12 bg-white sm:h-80">
              {/* AFTER Layer (Full width underneath) */}
              {/* Untuk memakai screenshot asli: ganti blok div ini dengan <img src="/sedetik-after.png" alt="Sedetik After" className="h-full w-full object-cover" /> */}
              <div className="flex h-full w-full flex-col justify-between bg-[#111318] p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#1d4ed8] px-3 py-1 font-mono text-[11px] font-semibold">
                    AFTER · SISTEM SEDETIK
                  </span>
                  <span className="font-mono text-xs text-[#34d399]">
                    ● Realtime & Tervalidasi
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="font-mono text-[10px] text-white/50">
                      STATUS INPUT
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#34d399]">
                      Auto-Validated
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="font-mono text-[10px] text-white/50">
                      DOKUMEN
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      1-Klik Export
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="font-mono text-[10px] text-white/50">
                      ATURAN
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#93c5fd]">
                      Terstandar
                    </p>
                  </div>
                </div>
                <p className="font-mono text-xs text-white/60">
                  Operator input sesuai aturan → Rekap & dokumen laporan langsung
                  jadi secara real-time.
                </p>
              </div>

              {/* BEFORE Layer (Clipped by sliderPos) */}
              {/* Untuk memakai screenshot asli: ganti blok div ini dengan <img src="/sedetik-before.png" alt="Alur Lama" className="h-full w-full object-cover" /> */}
              <div
                className="absolute inset-0 flex flex-col justify-between bg-[#eceae2] p-6 text-[#111318]"
                style={{
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#111318]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#525866]">
                    BEFORE · ALUR MANUAL
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3 opacity-80">
                  <div className="rounded-xl border border-dashed border-[#111318]/25 bg-white/70 p-3">
                    <p className="font-mono text-[10px] text-[#525866]">
                      FORMAT DATA
                    </p>
                    <p className="mt-1 text-sm font-semibold text-amber-700">
                      Rawan Typo
                    </p>
                  </div>
                  <div className="rounded-xl border border-dashed border-[#111318]/25 bg-white/70 p-3">
                    <p className="font-mono text-[10px] text-[#525866]">
                      REKAP LAPORAN
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      Copy-Paste Manual
                    </p>
                  </div>
                  <div className="rounded-xl border border-dashed border-[#111318]/25 bg-white/70 p-3">
                    <p className="font-mono text-[10px] text-[#525866]">
                      WAKTU SUSUN
                    </p>
                    <p className="mt-1 text-sm font-semibold text-red-700">
                      Lambat & Berulang
                    </p>
                  </div>
                </div>
                <p className="font-mono text-xs text-[#525866]">
                  Operator kirim data terpisah → Admin cek manual satu per satu →
                  Susun dokumen ulang.
                </p>
              </div>

              {/* Divider handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#1d4ed8]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -left-4 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#1d4ed8] bg-white font-mono text-xs font-bold text-[#1d4ed8] shadow-md">
                  ↔
                </div>
              </div>

              {/* Accessible invisible range input covering container */}
              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Geser perbandingan Before dan After"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function RuleBadge({ passed, label }: { passed: boolean; label: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${
        passed
          ? "bg-[#d1fae5] text-[#065f46]"
          : "bg-amber-100 text-amber-800"
      }`}
    >
      <span>{passed ? "✓" : "!"}</span>
      <span>{label}</span>
    </span>
  );
}
