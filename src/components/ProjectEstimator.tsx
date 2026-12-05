"use client";

import { useState } from "react";
import {
  ESTIMATOR_PROJECT_TYPES,
  ESTIMATOR_TIMELINES,
  PROFILE,
} from "@/data/portfolio";

export default function ProjectEstimator() {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([
    ESTIMATOR_PROJECT_TYPES[0],
  ]);
  const [selectedTimeline, setSelectedTimeline] = useState<string>(
    ESTIMATOR_TIMELINES[0]
  );
  const [clientName, setClientName] = useState("");
  const [notes, setNotes] = useState("");

  const toggleProjectType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]
    );
  };

  const projectSummary =
    selectedTypes.length > 0
      ? selectedTypes.join(", ")
      : "Belum dipilih (Konsultasi umum)";

  const composedMessage = [
    `Halo Satria${clientName ? `, saya ${clientName}` : ""}.`,
    `Saya tertarik diskusi proyek dengan detail berikut:`,
    `- Jenis Proyek: ${projectSummary}`,
    `- Target Timeline: ${selectedTimeline}`,
    notes.trim() ? `- Catatan: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = `${PROFILE.contact.whatsappUrl}?text=${encodeURIComponent(
    composedMessage
  )}`;

  const emailSubject = `Diskusi Proyek: ${projectSummary}`;
  const emailHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(composedMessage)}`;

  return (
    <div className="rounded-3xl border border-[#111318]/12 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center justify-between border-b border-[#111318]/10 pb-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1d4ed8]">
            Interactive Project Estimator
          </p>
          <h3 className="mt-1 text-xl font-bold tracking-tight text-[#111318]">
            Susun Kebutuhan Proyek Anda
          </h3>
        </div>
        <span className="hidden rounded-full bg-[#f6f5f1] px-3 py-1 font-mono text-[11px] text-[#525866] sm:inline-block">
          Tanpa komitmen
        </span>
      </div>

      <div className="mt-6 space-y-6">
        {/* Step 1: Jenis Proyek */}
        <div>
          <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525866]">
            1. Jenis Proyek (boleh pilih lebih dari satu)
          </label>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {ESTIMATOR_PROJECT_TYPES.map((type) => {
              const active = selectedTypes.includes(type);
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => toggleProjectType(type)}
                  className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? "border-[#111318] bg-[#111318] text-white"
                      : "border-[#111318]/15 bg-[#f6f5f1] text-[#111318] hover:border-[#1d4ed8]"
                  }`}
                >
                  {active ? "✓ " : "+ "}
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Target Timeline */}
        <div>
          <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525866]">
            2. Target Timeline
          </label>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {ESTIMATOR_TIMELINES.map((timeline) => {
              const active = selectedTimeline === timeline;
              return (
                <button
                  key={timeline}
                  type="button"
                  onClick={() => setSelectedTimeline(timeline)}
                  className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? "border-[#1d4ed8] bg-[#dbeafe] text-[#1d4ed8]"
                      : "border-[#111318]/15 bg-[#f6f5f1] text-[#111318] hover:border-[#1d4ed8]"
                  }`}
                >
                  {timeline}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Nama & Catatan Singkat */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525866]">
              Nama Anda (Opsional)
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Contoh: Budi / PT Maju"
              className="mt-1.5 w-full rounded-xl border border-[#111318]/15 bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#111318] outline-none focus:border-[#1d4ed8]"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525866]">
              Catatan Singkat (Opsional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Misal: butuh sistem rekap harian"
              className="mt-1.5 w-full rounded-xl border border-[#111318]/15 bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#111318] outline-none focus:border-[#1d4ed8]"
            />
          </div>
        </div>

        {/* Live Message Preview */}
        <div className="rounded-2xl border border-[#111318]/10 bg-[#f6f5f1] p-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525866]">
            Pratinjau Pesan Otomatis
          </p>
          <pre className="mt-2 whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#111318]/85">
            {composedMessage}
          </pre>
        </div>

        {/* Action Buttons */}
        <div className="grid gap-3 sm:grid-cols-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111318] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1d4ed8]"
          >
            <span>Kirim via WhatsApp</span>
            <span>↗</span>
          </a>
          <a
            href={emailHref}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#111318]/20 bg-white px-5 py-3 text-sm font-semibold text-[#111318] transition-all hover:border-[#111318] hover:bg-[#f6f5f1]"
          >
            <span>Kirim via Email</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
