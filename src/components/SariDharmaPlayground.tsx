"use client";

import { useState } from "react";
import { SARI_DHARMA_PROJECT } from "@/data/portfolio";

type DemoMode = "katalog" | "tracking" | "stok";

const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: "Dupa Harum Cendana",
    price: 25000,
    recs: ["Kwangen & Canang", "Minyak Wangi Cendana"],
  },
  {
    id: 2,
    name: "Bokor Kuningan Ukir",
    price: 185000,
    recs: ["Dupa Harum Cendana", "Kain Poleng Bali"],
  },
];

const STAGES = [
  { key: "menunggu", label: "Pesanan Diterima" },
  { key: "disiapkan", label: "Sedang Disiapkan" },
  { key: "siap_kirim", label: "Siap Diambil / Diantar" },
  { key: "selesai", label: "Pesanan Selesai" },
];

export default function SariDharmaPlayground() {
  const [mode, setMode] = useState<DemoMode>("katalog");
  const [selectedProdId, setSelectedProdId] = useState<number>(1);
  const [stageIdx, setStageIdx] = useState<number>(1);
  const [ropApplied, setRopApplied] = useState<boolean>(false);

  const activeProduct =
    SAMPLE_PRODUCTS.find((p) => p.id === selectedProdId) ?? SAMPLE_PRODUCTS[0];

  return (
    <div className="overflow-hidden rounded-3xl border border-[#111318]/12 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-[#111318]/10 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-[#1d4ed8]">
              {SARI_DHARMA_PROJECT.index} · FEATURED CASE STUDY
            </span>
            <span className="rounded-full bg-[#dbeafe] px-3 py-1 font-mono text-[11px] font-medium text-[#1d4ed8]">
              {SARI_DHARMA_PROJECT.category}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {SARI_DHARMA_PROJECT.techStack.map((tech) => (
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
            <h3 className="text-2xl font-bold tracking-tight text-[#111318] sm:text-3xl">
              {SARI_DHARMA_PROJECT.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#525866]">
              {SARI_DHARMA_PROJECT.tagline}
            </p>
          </div>

          <div className="inline-flex flex-wrap rounded-full border border-[#111318]/12 bg-[#f6f5f1] p-1">
            <button
              type="button"
              onClick={() => setMode("katalog")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                mode === "katalog"
                  ? "bg-[#111318] text-white"
                  : "text-[#525866] hover:text-[#111318]"
              }`}
            >
              Katalog & Rahinan
            </button>
            <button
              type="button"
              onClick={() => setMode("tracking")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                mode === "tracking"
                  ? "bg-[#111318] text-white"
                  : "text-[#525866] hover:text-[#111318]"
              }`}
            >
              Lacak & Nota
            </button>
            <button
              type="button"
              onClick={() => setMode("stok")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                mode === "stok"
                  ? "bg-[#111318] text-white"
                  : "text-[#525866] hover:text-[#111318]"
              }`}
            >
              Pengingat Stok ML
            </button>
          </div>
        </div>

        {/* Problem -> Solution -> Impact */}
        <div className="mt-6 grid gap-4 border-t border-[#111318]/10 pt-5 text-xs sm:grid-cols-3">
          <div>
            <span className="font-mono font-semibold uppercase tracking-wider text-[#525866]">
              Masalah
            </span>
            <p className="mt-1 leading-relaxed text-[#111318]">
              {SARI_DHARMA_PROJECT.problem}
            </p>
          </div>
          <div>
            <span className="font-mono font-semibold uppercase tracking-wider text-[#1d4ed8]">
              Solusi
            </span>
            <p className="mt-1 leading-relaxed text-[#111318]">
              {SARI_DHARMA_PROJECT.solution}
            </p>
          </div>
          <div>
            <span className="font-mono font-semibold uppercase tracking-wider text-[#10b981]">
              Dampak
            </span>
            <p className="mt-1 leading-relaxed text-[#111318]">
              {SARI_DHARMA_PROJECT.impact}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Playground Body */}
      <div className="bg-[#f6f5f1] p-6 sm:p-8">
        {mode === "katalog" && (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-[#111318]/10 bg-white p-5">
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
                <strong>Info Rahinan:</strong> Purnama 3 hari lagi — yuk siapkan
                dupa &amp; sarana sembahyangmu.
              </div>
              <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525866]">
                Pilih Produk untuk Simulasi Rekomendasi ML
              </p>
              <div className="mt-2.5 space-y-2">
                {SAMPLE_PRODUCTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedProdId(item.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                      selectedProdId === item.id
                        ? "border-[#1d4ed8] bg-[#dbeafe]/40 font-semibold text-[#111318]"
                        : "border-[#111318]/10 bg-[#f6f5f1] text-[#525866]"
                    }`}
                  >
                    <span>{item.name}</span>
                    <span className="font-mono">
                      Rp{item.price.toLocaleString("id-ID")}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#111318]/10 bg-white p-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1d4ed8]">
                Output Hybrid Recommender (TF-IDF + Co-Occurrence)
              </span>
              <h4 className="mt-1.5 text-sm font-bold text-[#111318]">
                Sering Dibeli Bersamaan dengan {activeProduct.name}:
              </h4>
              <div className="mt-3 space-y-2">
                {activeProduct.recs.map((rec) => (
                  <div
                    key={rec}
                    className="flex items-center justify-between rounded-xl border border-[#111318]/10 bg-[#f6f5f1] px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-semibold text-[#111318]">{rec}</span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-800">
                      Tersedia
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {mode === "tracking" && (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-[#111318]/10 bg-white p-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] text-[#525866]">
                    KODE PESANAN WA
                  </span>
                  <h4 className="font-mono text-base font-bold text-[#111318]">
                    SD-2612-0001
                  </h4>
                </div>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-amber-900">
                  Pemesan: Ma***** (Privasi Aman)
                </span>
              </div>
              <div className="mt-4 space-y-2">
                {STAGES.map((st, idx) => {
                  const done = idx <= stageIdx;
                  return (
                    <button
                      key={st.key}
                      type="button"
                      onClick={() => setStageIdx(idx)}
                      className="flex w-full items-center gap-3 rounded-xl border border-[#111318]/10 px-3 py-2 text-left text-xs transition hover:bg-[#f6f5f1]"
                    >
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                          done
                            ? "bg-emerald-600 text-white"
                            : "bg-[#f6f5f1] text-[#525866]"
                        }`}
                      >
                        {done ? "✓" : idx + 1}
                      </span>
                      <span
                        className={
                          done
                            ? "font-semibold text-[#111318]"
                            : "text-[#525866]"
                        }
                      >
                        {st.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#111318]/10 bg-white p-5 text-xs">
              <div className="flex items-center justify-between border-b border-[#111318]/10 pb-3">
                <strong className="text-sm text-[#111318]">
                  Pratinjau Modal Nota
                </strong>
                <span className="rounded-full bg-[#111318] px-3 py-1 font-mono text-[10px] text-white">
                  Tanpa Pindah Halaman
                </span>
              </div>
              <div className="mt-3 space-y-2">
                <div className="flex justify-between text-[#525866]">
                  <span>Dupa Harum Cendana (2×)</span>
                  <span className="font-semibold text-[#111318]">Rp50.000</span>
                </div>
                <div className="flex justify-between border-t border-[#111318]/10 pt-2 font-bold text-[#111318]">
                  <span>Total Pembayaran</span>
                  <span className="text-[#1d4ed8]">Rp50.000</span>
                </div>
              </div>
              <p className="mt-4 text-[11px] text-[#525866]">
                Klik tahapan di sebelah kiri untuk melihat simulasi progres
                pelacakan pesanan secara real-time.
              </p>
            </div>
          </div>
        )}

        {mode === "stok" && (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-[#111318]/10 bg-white p-5 text-xs">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525866]">
                UX Redesign: Zero Tech Jargon
              </span>
              <div className="mt-3 space-y-2.5">
                <div className="rounded-xl border border-red-200 bg-red-50 p-3">
                  <div className="font-semibold text-red-900">
                    Sebelum (Bahasa Teknis):
                  </div>
                  <p className="mt-0.5 text-red-800">
                    &quot;2 Peringatan ML • Saran ROP: 8 • Sync ML&quot;
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                  <div className="font-semibold text-emerald-900">
                    Sesudah (Bahasa Pemilik Toko):
                  </div>
                  <p className="mt-0.5 text-emerald-800">
                    &quot;2 Barang Hampir Habis • Batas Aman Disarankan: 8 •
                    Perbarui Perkiraan Stok&quot;
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#111318]/10 bg-white p-5 text-xs">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1d4ed8]">
                Simulasi 1-Klik Batas Aman Stok
              </span>
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5">
                <div className="font-bold text-[#111318]">
                  Dupa Harum Cendana
                </div>
                <p className="mt-1 text-[#525866]">
                  Sisa stok: <strong>4</strong> • Batas aman sekarang:{" "}
                  <strong>{ropApplied ? 8 : 5}</strong> • Disarankan:{" "}
                  <strong className="text-[#1d4ed8]">8</strong>
                </p>
                <button
                  type="button"
                  onClick={() => setRopApplied(true)}
                  disabled={ropApplied}
                  className={`mt-3 rounded-full px-4 py-1.5 text-[11px] font-bold text-white transition ${
                    ropApplied
                      ? "bg-emerald-600"
                      : "bg-[#111318] hover:bg-[#1d4ed8]"
                  }`}
                >
                  {ropApplied
                    ? "✓ Batas Aman Diperbarui (8)"
                    : "Pakai Batas Aman Ini (8)"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
