import HeroBrowserPreview from "@/components/HeroBrowserPreview";
import Navbar from "@/components/Navbar";
import ProjectEstimator from "@/components/ProjectEstimator";
import SariDharmaPlayground from "@/components/SariDharmaPlayground";
import ScrollReveal from "@/components/ScrollReveal";
import SedetikPlayground from "@/components/SedetikPlayground";
import { CAPABILITIES, EXPERIENCES, PROFILE } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f6f5f1] text-[#111318]">
      <Navbar />

      <main>
        {/* 1. HERO SECTION */}
        <section
          id="hero"
          className="relative overflow-hidden border-b border-[#111318]/10 px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24"
        >
          <div className="mx-auto max-w-6xl">
            {/* Top Status Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#111318]/12 bg-white px-3.5 py-1.5 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#10b981]" />
              <span className="font-mono text-xs font-medium text-[#111318]">
                {PROFILE.availability}
              </span>
            </div>

            {/* Layered Editorial Wordmark + Tilted Browser Mockup */}
            <div className="relative mt-10 sm:mt-12">
              <h1
                aria-label={PROFILE.brand}
                className="select-none text-center text-[clamp(3.2rem,11.5vw,9.2rem)] font-extrabold leading-[0.88] tracking-tighter text-[#111318]"
              >
                SATRIA
                <span className="block text-[#111318]/15">ARIMBAWA</span>
              </h1>

              {/* Tilted Browser Window Preview layered over wordmark */}
              <HeroBrowserPreview />
            </div>

            {/* Bottom Hero Value Prop + CTAs */}
            <div className="mt-12 flex flex-col justify-between gap-8 border-t border-[#111318]/10 pt-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
                  {PROFILE.role}
                </p>
                <p className="mt-2 text-xl font-semibold leading-snug tracking-tight text-[#111318] sm:text-2xl">
                  {PROFILE.headline}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525866] sm:text-base">
                  {PROFILE.subheadline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="rounded-full bg-[#111318] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1d4ed8]"
                >
                  Coba Playground Karya
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-[#111318]/20 bg-white px-6 py-3 text-sm font-semibold text-[#111318] transition-all hover:border-[#111318]"
                >
                  Estimasi Proyek →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. WORK SECTION — INTERACTIVE CASE-STUDY PLAYGROUND */}
        <section id="work" className="px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <ScrollReveal className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#525866]">
                Selected Work & Playground
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#111318] sm:text-5xl">
                Membangun sistem web yang{" "}
                <span className="text-[#1d4ed8]">praktis</span>, terstruktur,
                dan siap dipakai tim.
              </h2>
            </ScrollReveal>

            <div className="mt-12 space-y-6">
              {/* Interactive Flagship Card: Sedetik */}
              <ScrollReveal delay={100}>
                <SedetikPlayground />
              </ScrollReveal>

              {/* Interactive Case Study 02: Sari Dharma Katalog */}
              <ScrollReveal delay={140}>
                <SariDharmaPlayground />
              </ScrollReveal>

              {/* Secondary Dark Watermark Card: GitHub Archive */}
              <ScrollReveal delay={180}>
                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#111318] p-7 text-white transition-transform hover:-translate-y-0.5 sm:flex-row sm:items-center sm:p-9"
                >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-8 -bottom-6 select-none font-mono text-[8rem] font-black leading-none text-white/[0.04]"
                >
                  03
                </span>
                <div className="relative z-10 max-w-xl">
                  <span className="inline-block rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-white/75">
                    03 · REPOSITORI & EKSPERIMEN
                  </span>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight">
                    Lihat Kode & Eksperimen Lain di GitHub
                  </h3>
                  <p className="mt-1.5 text-sm text-white/65">
                    Kumpulan proyek open-source, komponen UI, dan utilitas teknis
                    yang saya kembangkan.
                  </p>
                </div>
                <div className="relative z-10 mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#111318] transition-colors group-hover:bg-[#dbeafe] sm:mt-0">
                  <span>{PROFILE.contact.githubDisplay}</span>
                  <span>↗</span>
                </div>
                </a>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* 3. CAPABILITIES SECTION — DARK 2x2 BENTO GRID */}
        <section id="capabilities" className="px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <ScrollReveal className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#525866]">
                Capabilities
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#111318] sm:text-5xl">
                Solusi teknis{" "}
                <span className="text-[#1d4ed8]">end-to-end</span> — dari
                antarmuka hingga otomasi alur kerja.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <div className="mt-12 grid overflow-hidden rounded-3xl bg-[#111318] text-white md:grid-cols-2">
              {CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap.index}
                  className={`flex flex-col justify-between p-7 sm:p-9 ${
                    idx % 2 === 0 ? "md:border-r md:border-white/10" : ""
                  } ${idx < 2 ? "border-b border-white/10" : ""} ${
                    idx === 2 ? "border-b border-white/10 md:border-b-0" : ""
                  }`}
                >
                  <div>
                    <span className="font-mono text-xs text-white/40">
                      {cap.index}
                    </span>
                    <h3 className="mt-4 text-2xl font-bold tracking-tight">
                      <span className="text-white">{cap.titleLead}</span>{" "}
                      <span className="text-white/45">{cap.titleMuted}</span>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      {cap.description}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/12 bg-white/5 px-3 py-1 font-mono text-[11px] text-white/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 4. EXPERIENCE SECTION */}
        <section
          id="experience"
          className="border-t border-[#111318]/10 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <ScrollReveal className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#525866]">
                Experience
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#111318] sm:text-5xl">
                Pengalaman membangun{" "}
                <span className="text-[#1d4ed8]">sistem operasional</span> dan
                solusi web untuk klien.
              </h2>
            </ScrollReveal>

            <div className="mt-12 divide-y divide-[#111318]/12 border-y border-[#111318]/12">
              {EXPERIENCES.map((exp, idx) => (
                <ScrollReveal
                  key={`${exp.role}-${exp.organization}`}
                  delay={idx * 100}
                >
                  <div className="grid gap-4 py-7 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-5">
                    <h3 className="text-lg font-bold tracking-tight text-[#111318] sm:text-xl">
                      {exp.role}
                    </h3>
                  </div>
                  <div className="md:col-span-5">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
                      {exp.organization}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                      {exp.summary}
                    </p>
                  </div>
                  <div className="md:col-span-2 md:text-right">
                    <span className="font-mono text-xs font-medium text-[#525866]">
                      {exp.period}
                    </span>
                  </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CONTACT & INTERACTIVE PROJECT ESTIMATOR */}
        <section
          id="contact"
          className="border-t border-[#111318]/10 bg-[#eceae2]/70 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left: Headline & Direct Contact Cards */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#525866]">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#111318] sm:text-5xl">
                Punya proyek atau sistem yang ingin dirapikan?{" "}
                <span className="text-[#1d4ed8]">Mari diskusi.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#525866] sm:text-base">
                Pilih jenis kebutuhan dan timeline Anda di sebelah kanan, atau
                hubungi saya langsung lewat kanal di bawah ini.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="flex items-center justify-between rounded-2xl border border-[#111318]/10 bg-white p-4 transition-all hover:border-[#1d4ed8]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#dbeafe] font-mono text-xs font-bold text-[#1d4ed8]">
                      @
                    </span>
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525866]">
                        EMAIL
                      </p>
                      <p className="text-sm font-semibold text-[#111318]">
                        {PROFILE.contact.email}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-sm text-[#525866]">↗</span>
                </a>

                <a
                  href={PROFILE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#111318]/10 bg-white p-4 transition-all hover:border-[#1d4ed8]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#dbeafe] font-mono text-xs font-bold text-[#1d4ed8]">
                      WA
                    </span>
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525866]">
                        WHATSAPP
                      </p>
                      <p className="text-sm font-semibold text-[#111318]">
                        {PROFILE.contact.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-sm text-[#525866]">↗</span>
                </a>

                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#111318]/10 bg-white p-4 transition-all hover:border-[#1d4ed8]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#dbeafe] font-mono text-xs font-bold text-[#1d4ed8]">
                      GH
                    </span>
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525866]">
                        GITHUB
                      </p>
                      <p className="text-sm font-semibold text-[#111318]">
                        {PROFILE.contact.githubDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-sm text-[#525866]">↗</span>
                </a>
              </div>
            </div>

            {/* Right: Interactive Project Estimator */}
            <ScrollReveal delay={120} className="lg:col-span-7">
              <ProjectEstimator />
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* 6. INSET DARK FOOTER */}
      <footer className="bg-[#eceae2]/70 px-5 pt-4 pb-8 sm:px-8">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#111318] p-7 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-7 sm:flex-row sm:items-center">
            <div>
              <p className="text-lg font-bold tracking-tight">
                © 2026 {PROFILE.brand}
              </p>
              <p className="mt-1 font-mono text-xs text-white/55">
                {PROFILE.role} · Web & Technical Systems
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-xs text-white/80 transition-colors hover:border-white hover:text-white"
              >
                GitHub
              </a>
              <a
                href={PROFILE.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-xs text-white/80 transition-colors hover:border-white hover:text-white"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-xs text-white/80 transition-colors hover:border-white hover:text-white"
              >
                Email
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              <a
                href="#work"
                className="rounded-full bg-white/5 px-3.5 py-1.5 font-mono text-xs text-white/75 transition-colors hover:bg-white/15 hover:text-white"
              >
                Work ↗
              </a>
              <a
                href="#capabilities"
                className="rounded-full bg-white/5 px-3.5 py-1.5 font-mono text-xs text-white/75 transition-colors hover:bg-white/15 hover:text-white"
              >
                Capabilities ↗
              </a>
              <a
                href="#experience"
                className="rounded-full bg-white/5 px-3.5 py-1.5 font-mono text-xs text-white/75 transition-colors hover:bg-white/15 hover:text-white"
              >
                Experience ↗
              </a>
              <a
                href="#contact"
                className="rounded-full bg-white/5 px-3.5 py-1.5 font-mono text-xs text-white/75 transition-colors hover:bg-white/15 hover:text-white"
              >
                Contact ↗
              </a>
            </div>

            <a
              href="#hero"
              className="rounded-full border border-white/15 px-4 py-1.5 font-mono text-xs text-white/80 transition-colors hover:border-white hover:text-white"
            >
              Kembali ke atas ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
