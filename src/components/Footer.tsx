import { Phone, Code2 } from "lucide-react";
import { COMPANY_INFO, DEVELOPER_CREDIT } from "../data/siteData";
import {
  FacebookIcon,
  TelegramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "./Icons";

export function Footer() {
  return (
    <div className="w-full">
      {/* MAIN COMPANY CURVED NAVY FOOTER (Matching screenshot bottom wave!) */}
      <footer className="relative bg-gradient-to-b from-[#0437a6] via-[#002070] to-[#001650] text-white overflow-hidden">
        {/* Top wave contour matching screenshot */}
        <svg
          viewBox="0 0 1440 44"
          className="w-full h-7 sm:h-10 block -mt-px fill-[#f4f7fc]"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,0 L1440,0 L1440,18 C1180,46 920,4 660,26 C400,46 180,6 0,24 Z" />
        </svg>

        {/* Subtle glossy wave sweep accent */}
        <div
          className="pointer-events-none absolute top-0 right-1/4 w-[500px] h-24 rounded-full bg-sky-400/10 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-3 pb-7">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* RIGHT: Glossy Crimson-Red Phone Pill Button (exact screenshot match!) */}
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="red-cta-gloss group inline-flex items-center gap-3 px-2.5 py-2 pl-6 rounded-full border-2 border-white/25 hover:scale-[1.02] transition-transform shrink-0"
              aria-label={`اتصل بنا على ${COMPANY_INFO.phone}`}
            >
              <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#c90d25] flex items-center justify-center shadow-sm shrink-0">
                <Phone className="w-5 h-5 fill-[#c90d25]" />
              </span>
              <span
                className="text-[22px] sm:text-[26px] font-black text-white tracking-wider tabular-nums leading-none"
                dir="ltr"
              >
                {COMPANY_INFO.phone}
              </span>
            </a>

            {/* CENTER: Quote flanked by hairline dividers + supervision line */}
            <div className="flex flex-col items-center text-center flex-1 w-full max-w-2xl">
              <div className="w-full flex items-center justify-center gap-4">
                <span
                  className="hidden sm:block h-px flex-1 bg-white/35 max-w-[110px]"
                  aria-hidden="true"
                />
                <p className="text-[17px] sm:text-[21px] font-extrabold text-white whitespace-nowrap">
                  {COMPANY_INFO.footerQuote}
                </p>
                <span
                  className="hidden sm:block h-px flex-1 bg-white/35 max-w-[110px]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 text-[12.5px] sm:text-[13.5px] font-semibold text-sky-200">
                {COMPANY_INFO.supervision} · {COMPANY_INFO.location} ·{" "}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors"
                  dir="ltr"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
            </div>

            {/* LEFT: 4 Circular White Social Icons matching screenshot */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تيليجرام شركة العاقل"
                className="w-10 h-10 rounded-full bg-white text-[#002070] hover:bg-sky-100 hover:scale-105 transition-all flex items-center justify-center shadow-md"
              >
                <TelegramIcon className="w-5 h-5" />
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="واتساب شركة العاقل"
                className="w-10 h-10 rounded-full bg-white text-[#128c7e] hover:bg-emerald-50 hover:scale-105 transition-all flex items-center justify-center shadow-md"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a
                href="#projects"
                aria-label="يوتيوب شركة العاقل"
                className="w-10 h-10 rounded-full bg-white text-[#002070] hover:bg-red-50 hover:text-[#c90d25] hover:scale-105 transition-all flex items-center justify-center shadow-md"
              >
                <YouTubeIcon className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                aria-label="فيسبوك شركة العاقل"
                className="w-10 h-10 rounded-full bg-white text-[#002070] hover:bg-sky-100 hover:scale-105 transition-all flex items-center justify-center shadow-md"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-white/12 text-center text-[12px] font-semibold text-sky-200/80">
            © {new Date().getFullYear()} {COMPANY_INFO.fullName}. جميع الحقوق محفوظة.
          </div>
        </div>
      </footer>

      {/* SEPARATE DEVELOPER / DESIGNER CREDIT STRIP (Clearly outside the company site) */}
      <aside
        aria-label="حقوق المصمم والمبرمج"
        className="w-full bg-[#0f172a] border-t-2 border-slate-700/80 text-slate-300"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-3 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[12.5px]">
          <div className="inline-flex items-center gap-2 font-bold text-slate-200">
            <Code2 className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              {DEVELOPER_CREDIT.title}:{" "}
              <strong className="text-white font-black">
                {DEVELOPER_CREDIT.name}
              </strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {DEVELOPER_CREDIT.phones.map((num, idx) => (
              <div key={num} className="inline-flex items-center gap-2">
                {idx > 0 && (
                  <span className="text-slate-600" aria-hidden="true">
                    -
                  </span>
                )}
                <a
                  href={`tel:${num}`}
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-amber-300 transition-colors font-bold tabular-nums"
                  dir="ltr"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>{num}</span>
                </a>
                <a
                  href={`https://wa.me/967${num}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`واتساب المطور أبوطلال ${num}`}
                  className="text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
