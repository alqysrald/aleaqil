import {
  ShieldCheck,
  Target,
  Handshake,
  Headphones,
  ArrowLeft,
  ChevronLeft,
  Check,
} from "lucide-react";
import { ASSETS, PROJECTS, ProjectItem } from "../data/siteData";

interface HighlightsAndProjectsProps {
  onContactClick: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onViewAllProjects: () => void;
}

const VALUE_ITEMS = [
  { label: "جودة مضمونة", Icon: ShieldCheck },
  { label: "دقة في التنفيذ", Icon: Target },
  { label: "التزام بالمواعيد", Icon: Handshake },
  { label: "دعم واستشارات فنية", Icon: Headphones },
];

const WHY_POINTS = [
  "خبرة واسعة في المجال",
  "تصاميم عصرية مبتكرة",
  "جودة عالية في التنفيذ",
  "متابعة دقيقة للمشروع",
];

export function HighlightsAndProjects({
  onContactClick,
  onSelectProject,
  onViewAllProjects,
}: HighlightsAndProjectsProps) {
  return (
    <div className="relative bg-gradient-to-b from-white via-[#f5f8fd] to-[#eef3fb] overflow-hidden">
      {/* CURVED FEATURE RIBBON & RED CTA BAR (overlapping hero bottom!) */}
      <div className="relative z-20 -mt-5 lg:-mt-7 pb-6">
        {/* Decorative sweeping red/blue ribbons on far left and right edges (matching screenshot) */}
        <svg
          viewBox="0 0 180 90"
          className="hidden md:block pointer-events-none absolute -top-2 right-0 w-36 lg:w-44 h-auto"
          aria-hidden="true"
        >
          <path d="M180 0C120 22 65 55 15 90H0C55 48 112 16 180 0Z" fill="#002277" />
          <path d="M180 18C125 36 72 64 28 90H18C68 58 118 28 180 18Z" fill="#c90d25" />
        </svg>
        <svg
          viewBox="0 0 180 90"
          className="hidden md:block pointer-events-none absolute -top-2 left-0 w-36 lg:w-44 h-auto -scale-x-100"
          aria-hidden="true"
        >
          <path d="M180 0C120 22 65 55 15 90H0C55 48 112 16 180 0Z" fill="#002277" />
          <path d="M180 18C125 36 72 64 28 90H18C68 58 118 28 180 18Z" fill="#c90d25" />
        </svg>

        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="ribbon-surface rounded-[28px] lg:rounded-full border border-white px-4 py-4 sm:px-7 sm:py-3.5 flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-6">
            {/* 4 Quality Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 lg:gap-7 w-full lg:w-auto flex-1">
              {VALUE_ITEMS.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="flex items-center justify-center lg:justify-start gap-2.5 sm:gap-3"
                >
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-b from-[#e9f0fb] to-[#d5e3f7] border border-white shadow-[0_4px_10px_rgba(0,26,102,0.12)] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#002277] stroke-[2.2]" />
                  </div>
                  <span className="text-[13px] sm:text-[15px] font-extrabold text-[#001d6e] whitespace-nowrap">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Primary Red Gloss CTA Button ("تواصل معنا الآن") */}
            <button
              type="button"
              onClick={onContactClick}
              className="red-cta-gloss group w-full sm:w-auto px-6 py-3 rounded-full text-white font-extrabold text-[15.5px] inline-flex items-center justify-center gap-3 whitespace-nowrap shrink-0 transition-transform active:scale-[0.98]"
            >
              <span>تواصل معنا الآن</span>
              <span className="w-6 h-6 rounded-full bg-white text-[#c90d25] flex items-center justify-center transition-transform group-hover:-translate-x-0.5">
                <ArrowLeft className="w-4 h-4 stroke-[2.8]" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* FEATURED PROJECTS & "لماذا العاقل ؟" SECTION */}
      <section id="projects" className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-2 pb-12 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-7 items-stretch">
          {/* RIGHT: "لماذا العاقل ؟" Navy Glossy Card with 3D Model House on Blueprints */}
          <div className="lg:col-span-3 relative overflow-hidden rounded-[26px] navy-surface-gloss text-white p-5 sm:p-6 shadow-[0_14px_34px_rgba(0,26,102,0.28)] flex flex-col justify-between min-h-[265px]">
            {/* Soft top sheen */}
            <div
              className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-sky-400/20 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <h2 className="text-[22px] sm:text-[24px] font-black text-white mb-4">
                لماذا العاقل ؟
              </h2>
              <ul className="space-y-2.5">
                {WHY_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-[14px] font-bold text-white/95"
                  >
                    <span className="w-5 h-5 rounded-full bg-gradient-to-b from-[#f01c37] to-[#b8091f] flex items-center justify-center shrink-0 shadow-sm">
                      <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Miniature 3D architectural model sitting on blueprints blended seamlessly */}
            <div className="relative z-0 -mx-5 -mb-5 mt-3 sm:-mx-6 sm:-mb-6 flex justify-end items-end">
              <div className="relative w-[170px] sm:w-[190px] lg:w-[180px] aspect-square ml-auto">
                <img
                  src={ASSETS.whyModelHouse}
                  alt="مجسم معماري لفيلا عصرية على مخططات هندسية"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center mix-blend-lighten rounded-tr-2xl opacity-95"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#032a8c] via-transparent to-transparent opacity-65"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#02257c] to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* MIDDLE: "أعمالنا المميزة" Title & Button */}
          <div className="lg:col-span-2 flex flex-col justify-center items-center text-center px-1 py-2">
            <h2 className="text-[26px] sm:text-[28px] xl:text-[30px] font-black text-[#001d6e] leading-tight">
              أعمالنا المميزة
            </h2>
            <p className="mt-2.5 text-[14px] font-semibold text-slate-600 leading-relaxed max-w-[260px]">
              نفخر بتقديم مشاريع معمارية متميزة تجمع بين الجمال والوظيفة والجودة العالية
            </p>
            <button
              type="button"
              onClick={onViewAllProjects}
              className="mt-5 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#05339d] to-[#001a66] hover:from-[#0842c2] hover:to-[#002277] text-white text-[14px] font-extrabold inline-flex items-center gap-2 shadow-[0_8px_18px_rgba(0,26,102,0.28)] transition-all whitespace-nowrap"
            >
              <span>عرض جميع المشاريع</span>
              <ChevronLeft className="w-4 h-4 stroke-[2.8]" />
            </button>
          </div>

          {/* LEFT: 4 Rounded Square Architectural Project Photo Cards */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 items-center">
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group relative aspect-[4/4.3] w-full rounded-[22px] overflow-hidden border-[3px] border-white shadow-[0_10px_24px_rgba(0,26,102,0.16)] bg-[#d9e5f7] text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c90d25]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#001a66]/90 via-[#001a66]/45 to-transparent p-3 pt-9 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
                >
                  <div className="text-[13px] font-extrabold text-white leading-tight truncate">
                    {project.title}
                  </div>
                  <div className="text-[11px] font-semibold text-sky-200 mt-0.5 truncate">
                    {project.location}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
