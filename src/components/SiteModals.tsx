import { useState, useEffect } from "react";
import { X, MapPin, Maximize2, Calendar, CheckCircle2, Phone, Search } from "lucide-react";
import {
  ProjectItem,
  ProjectCategory,
  ServiceItem,
  BlogPost,
  PROJECTS,
  ALL_SERVICES,
  BLOG_POSTS,
  COMPANY_INFO,
} from "../data/siteData";
import { WhatsAppIcon } from "./Icons";

interface ModalBackdropProps {
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidth?: string;
}

function ModalShell({
  onClose,
  title,
  children,
  maxWidth = "max-w-3xl",
}: ModalBackdropProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#00123d]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${maxWidth} max-h-[88vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col`}
      >
        <div className="navy-surface-gloss text-white px-5 py-3.5 flex items-center justify-between gap-3 shrink-0">
          <h3 className="text-[18px] font-black truncate">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-y-auto p-5 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

export function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  if (!project) return null;

  return (
    <ModalShell onClose={onClose} title={project.title}>
      <div className="space-y-5">
        <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#dfe8f7]">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[13.5px] font-bold text-[#001d6e]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#c90d25]" />
            {project.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Maximize2 className="w-4 h-4 text-[#022c8f]" />
            المساحة: {project.area}
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Calendar className="w-4 h-4 text-[#022c8f]" />
            السنة: {project.year}
          </span>
        </div>

        <p className="text-[15px] text-slate-700 leading-relaxed font-medium">
          {project.summary}
        </p>

        <div>
          <h4 className="text-[15px] font-black text-[#001d6e] mb-2.5">
            نطاق العمل الهندسي
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {project.scope.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-[14px] font-bold text-slate-700"
              >
                <CheckCircle2 className="w-4 h-4 text-[#c90d25] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center gap-3">
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
              `مرحباً شركة العاقل، أرغب في الاستفسار عن مشروع مشابه لـ: ${project.title}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#128c7e] hover:bg-[#0e7468] text-white font-extrabold text-[14px]"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>اطلب تصميماً مشابهاً عبر واتساب</span>
          </a>
          <a
            href={`tel:${COMPANY_INFO.phone}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full red-cta-gloss text-white font-extrabold text-[14px]"
          >
            <Phone className="w-4 h-4" />
            <span dir="ltr" className="tabular-nums">
              {COMPANY_INFO.phone}
            </span>
          </a>
        </div>
      </div>
    </ModalShell>
  );
}

export function AllProjectsModal({
  open,
  onClose,
  onSelectProject,
}: {
  open: boolean;
  onClose: () => void;
  onSelectProject: (p: ProjectItem) => void;
}) {
  const [category, setCategory] = useState<ProjectCategory>("الكل");
  if (!open) return null;

  const categories: ProjectCategory[] = ["الكل", "فلل سكنية", "عمائر سكنية", "تجاري"];
  const filtered =
    category === "الكل" ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <ModalShell onClose={onClose} title="معرض مشاريع شركة العاقل" maxWidth="max-w-5xl">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-[13.5px] font-extrabold transition-colors ${
                category === cat
                  ? "bg-[#002277] text-white"
                  : "bg-[#eef4fc] text-[#001d6e] hover:bg-[#dce8f9]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => {
                onClose();
                onSelectProject(project);
              }}
              className="group text-right bg-[#f7fafe] hover:bg-white rounded-2xl overflow-hidden border border-[#022c8f]/12 shadow-xs hover:shadow-md transition-all"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <div className="text-[12px] font-bold text-[#c90d25]">
                  {project.category} · {project.year}
                </div>
                <div className="text-[17px] font-black text-[#001d6e] mt-0.5">
                  {project.title}
                </div>
                <div className="text-[13px] font-semibold text-slate-600 mt-0.5">
                  {project.location} · {project.area}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </ModalShell>
  );
}

export function ServiceDetailModal({
  service,
  onClose,
}: {
  service: ServiceItem | null;
  onClose: () => void;
}) {
  if (!service) return null;

  return (
    <ModalShell onClose={onClose} title={`خدمة: ${service.title}`} maxWidth="max-w-xl">
      <div className="space-y-4">
        <div className="text-[14px] font-extrabold text-[#c90d25]">
          {service.shortSubtitle}
        </div>
        <p className="text-[15px] text-slate-700 leading-relaxed font-medium">
          {service.description}
        </p>
        <div className="bg-[#f4f7fc] rounded-2xl p-4 space-y-2.5 border border-[#022c8f]/10">
          {service.features.map((f) => (
            <div key={f} className="flex items-start gap-2.5 text-[14px] font-bold text-[#001d6e]">
              <CheckCircle2 className="w-4 h-4 text-[#c90d25] mt-1 shrink-0" />
              <span>{f}</span>
            </div>
          ))}
        </div>
        <p className="text-[12.5px] font-bold text-slate-500">
          {COMPANY_INFO.supervision}
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
              `مرحباً شركة العاقل، أرغب في الاستفسار عن خدمة: ${service.title}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#128c7e] hover:bg-[#0e7468] text-white font-extrabold text-[14px]"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>استشارة عبر واتساب</span>
          </a>
          <a
            href={`tel:${COMPANY_INFO.phone}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full red-cta-gloss text-white font-extrabold text-[14px]"
          >
            <Phone className="w-4 h-4" />
            <span dir="ltr" className="tabular-nums">
              {COMPANY_INFO.phone}
            </span>
          </a>
        </div>
      </div>
    </ModalShell>
  );
}

export function BlogArticleModal({
  post,
  onClose,
}: {
  post: BlogPost | null;
  onClose: () => void;
}) {
  if (!post) return null;

  return (
    <ModalShell onClose={onClose} title={post.title}>
      <div className="space-y-4">
        <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#dfe8f7]">
          <img
            src={post.image}
            alt={post.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="text-[13px] font-bold text-slate-500 flex items-center gap-2">
          <span className="text-[#c90d25]">{post.category}</span>
          <span aria-hidden="true">·</span>
          <span>{post.date}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>
        <div className="space-y-3">
          {post.content.map((para, i) => (
            <p
              key={i}
              className="text-[15.5px] text-slate-700 leading-relaxed font-medium"
            >
              {para}
            </p>
          ))}
        </div>
      </div>
    </ModalShell>
  );
}

export function SearchResultsModal({
  query,
  onClose,
  onSelectProject,
  onSelectService,
  onSelectPost,
}: {
  query: string | null;
  onClose: () => void;
  onSelectProject: (p: ProjectItem) => void;
  onSelectService: (s: ServiceItem) => void;
  onSelectPost: (b: BlogPost) => void;
}) {
  if (query === null) return null;

  const q = query.trim().toLowerCase();
  const matchedProjects = q
    ? PROJECTS.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q)
      )
    : PROJECTS;
  const matchedServices = q
    ? ALL_SERVICES.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.shortSubtitle.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q)
      )
    : ALL_SERVICES;
  const matchedPosts = q
    ? BLOG_POSTS.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.excerpt.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q)
      )
    : BLOG_POSTS;

  const total =
    matchedProjects.length + matchedServices.length + matchedPosts.length;

  return (
    <ModalShell
      onClose={onClose}
      title={q ? `نتائج البحث عن: "${query}"` : "تصفح محتوى الموقع"}
      maxWidth="max-w-2xl"
    >
      {total === 0 ? (
        <div className="py-10 text-center text-slate-600">
          <Search className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <p className="font-bold text-[16px] text-[#001d6e]">
            لم يتم العثور على نتائج مطابقة
          </p>
          <p className="text-[13.5px] mt-1">
            جرّب البحث بكلمات مثل: فيلا، تصميم، تخطيط، إشراف، تجاري
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {matchedServices.length > 0 && (
            <div>
              <h4 className="text-[14px] font-black text-[#c90d25] mb-2">
                الخدمات ({matchedServices.length})
              </h4>
              <div className="space-y-2">
                {matchedServices.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectService(s);
                    }}
                    className="w-full text-right p-3 rounded-xl bg-[#f4f7fc] hover:bg-[#e5eefb] transition-colors"
                  >
                    <div className="font-extrabold text-[15px] text-[#001d6e]">
                      {s.title}
                    </div>
                    <div className="text-[12.5px] text-slate-600">{s.shortSubtitle}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedProjects.length > 0 && (
            <div>
              <h4 className="text-[14px] font-black text-[#c90d25] mb-2">
                المشاريع ({matchedProjects.length})
              </h4>
              <div className="space-y-2">
                {matchedProjects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProject(p);
                    }}
                    className="w-full text-right p-3 rounded-xl bg-[#f4f7fc] hover:bg-[#e5eefb] transition-colors flex items-center gap-3"
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-14 h-12 rounded-lg object-cover shrink-0"
                    />
                    <div>
                      <div className="font-extrabold text-[15px] text-[#001d6e]">
                        {p.title}
                      </div>
                      <div className="text-[12.5px] text-slate-600">
                        {p.location} · {p.area}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedPosts.length > 0 && (
            <div>
              <h4 className="text-[14px] font-black text-[#c90d25] mb-2">
                المدونة ({matchedPosts.length})
              </h4>
              <div className="space-y-2">
                {matchedPosts.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectPost(b);
                    }}
                    className="w-full text-right p-3 rounded-xl bg-[#f4f7fc] hover:bg-[#e5eefb] transition-colors"
                  >
                    <div className="font-extrabold text-[15px] text-[#001d6e]">
                      {b.title}
                    </div>
                    <div className="text-[12.5px] text-slate-600">{b.excerpt}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </ModalShell>
  );
}
