import { FormEvent, useState, useRef, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Search,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { COMPANY_INFO, ALL_SERVICES, ServiceItem } from "../data/siteData";
import { AlAqilLogo } from "./AlAqilLogo";
import { WhatsAppIcon } from "./Icons";

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onSearch: (query: string) => void;
  onSelectService: (service: ServiceItem) => void;
}

export function Header({
  activeSection,
  onNavigate,
  onSearch,
  onSelectService,
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery.trim());
    setMobileMenuOpen(false);
  };

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  };

  return (
    <header className="relative z-40 w-full bg-gradient-to-b from-[#e4eefb] via-[#f2f6fd] to-white">
      {/* DESKTOP HEADER (Matching screenshot exact layout) */}
      <div className="hidden lg:block relative">
        {/* Soft glossy diagonal sky backdrop on the right behind the logo */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-[34%] bg-gradient-to-l from-[#e7f1fd] via-[#f5f9ff]/95 to-transparent"
          aria-hidden="true"
        />

        {/* Top Angled Navy Bar */}
        <div className="relative w-full h-[46px] flex items-center">
          <div className="relative h-full w-[72%] xl:w-[70%] mr-auto bg-gradient-to-l from-[#0a4bc4] via-[#022b8e] to-[#001a66] [clip-path:polygon(0_0,100%_0,96.2%_100%,0_100%)] shadow-[0_3px_12px_rgba(0,26,102,0.28)]">
            {/* Glossy diagonal sheen */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-l from-white/15 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="h-full pl-8 xl:pl-14 pr-16 flex items-center justify-end gap-5 text-white text-[13.5px] font-bold">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center gap-2 hover:text-sky-200 transition-colors whitespace-nowrap"
                dir="ltr"
              >
                <Phone className="w-4 h-4 fill-white/95 text-white shrink-0" />
                <span className="tabular-nums tracking-wide">{COMPANY_INFO.phone}</span>
              </a>
              <span className="h-4 w-px bg-white/35" aria-hidden="true" />
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-2 hover:text-sky-200 transition-colors whitespace-nowrap"
                dir="ltr"
              >
                <Mail className="w-4 h-4 text-white shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <span className="h-4 w-px bg-white/35" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <MapPin className="w-4 h-4 fill-white text-[#002277] shrink-0" />
                <span>{COMPANY_INFO.location}</span>
              </span>
            </div>
          </div>
          {/* Blue decorative swoosh stripe right of the angled bar */}
          <div
            className="pointer-events-none h-[46px] flex-1 bg-gradient-to-r from-[#d6e6fa] via-[#f0f6fe] to-[#d9e9fc]"
            aria-hidden="true"
          />
        </div>

        {/* White Curved Navigation Strip */}
        <div className="relative h-[60px] w-full bg-white shadow-[0_6px_18px_rgba(0,26,102,0.08)] border-b border-[#022c8f]/10">
          <div className="max-w-[1440px] mx-auto h-full px-6 xl:px-10 flex items-center justify-between gap-4">
            {/* Nav Links (shifted to clear the overlapping right logo) */}
            <nav
              aria-label="التنقل الرئيسي"
              className="flex items-center gap-1 xl:gap-2 pr-[185px] xl:pr-[220px]"
            >
              <button
                type="button"
                onClick={() => handleNavClick("home")}
                className={`relative px-6 h-[48px] flex items-center justify-center font-extrabold text-[15px] whitespace-nowrap transition-colors ${
                  activeSection === "home"
                    ? "bg-gradient-to-b from-[#063aa8] to-[#001d6e] text-white rounded-tr-2xl rounded-tl-xl shadow-[0_4px_12px_rgba(0,26,102,0.28)]"
                    : "text-[#001d6e] hover:text-[#c90d25]"
                }`}
              >
                <span>الرئيسية</span>
                {activeSection === "home" && (
                  <span
                    className="absolute bottom-0 inset-x-0 h-[3.5px] bg-gradient-to-r from-[#ee1c38] via-[#c90d25] to-[#ee1c38] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>

              {/* Services dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  aria-expanded={dropdownOpen}
                  className={`px-3.5 py-2.5 inline-flex items-center gap-1 font-extrabold text-[15px] whitespace-nowrap transition-colors ${
                    activeSection === "services"
                      ? "text-[#c90d25]"
                      : "text-[#001d6e] hover:text-[#c90d25]"
                  }`}
                >
                  <span>خدماتنا</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#c90d25] transition-transform ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {dropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-60 rounded-2xl bg-white shadow-[0_14px_34px_rgba(0,26,102,0.18)] border border-[#022c8f]/12 p-2 z-50">
                    {ALL_SERVICES.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          onSelectService(service);
                          setDropdownOpen(false);
                        }}
                        className="w-full text-right px-3.5 py-2.5 rounded-xl hover:bg-[#eef4fc] transition-colors flex flex-col"
                      >
                        <span className="text-[14px] font-bold text-[#001d6e]">
                          {service.title}
                        </span>
                        <span className="text-[11.5px] text-slate-500">
                          {service.shortSubtitle}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleNavClick("projects")}
                className={`px-3.5 py-2.5 font-extrabold text-[15px] whitespace-nowrap transition-colors ${
                  activeSection === "projects"
                    ? "text-[#c90d25]"
                    : "text-[#001d6e] hover:text-[#c90d25]"
                }`}
              >
                أعمالنا
              </button>

              <button
                type="button"
                onClick={() => handleNavClick("testimonials")}
                className={`px-3.5 py-2.5 font-extrabold text-[15px] whitespace-nowrap transition-colors ${
                  activeSection === "testimonials"
                    ? "text-[#c90d25]"
                    : "text-[#001d6e] hover:text-[#c90d25]"
                }`}
              >
                آراء العملاء
              </button>

              <button
                type="button"
                onClick={() => handleNavClick("blog")}
                className={`px-3.5 py-2.5 font-extrabold text-[15px] whitespace-nowrap transition-colors ${
                  activeSection === "blog"
                    ? "text-[#c90d25]"
                    : "text-[#001d6e] hover:text-[#c90d25]"
                }`}
              >
                المدونة
              </button>

              <button
                type="button"
                onClick={() => handleNavClick("contact")}
                className={`px-3.5 py-2.5 font-extrabold text-[15px] whitespace-nowrap transition-colors ${
                  activeSection === "contact"
                    ? "text-[#c90d25]"
                    : "text-[#001d6e] hover:text-[#c90d25]"
                }`}
              >
                اتصل بنا
              </button>
            </nav>

            {/* Left Search Box matching screenshot */}
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center bg-[#edf2f9] border border-[#cbd7ea] rounded-full h-[38px] overflow-hidden w-[225px] xl:w-[260px] shrink-0 shadow-inner"
            >
              <span className="pr-3 pl-1.5 text-[#001d6e]/75">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="بحث في الموقع ..."
                aria-label="بحث في الموقع"
                className="flex-1 min-w-0 bg-transparent text-[13px] font-semibold text-[#001d6e] placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="تنفيذ البحث"
                className="red-cta-gloss h-full px-3.5 text-white flex items-center justify-center rounded-l-full rounded-r-md transition-all"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Overlapping Large Company Logo Lockup on the Far Right (exact screenshot position!) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="absolute top-1.5 right-4 xl:right-8 z-50 transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#022c8f] rounded-2xl"
          aria-label="العودة إلى الرئيسية - شركة العاقل"
        >
          <AlAqilLogo showSupervision />
        </a>
      </div>

      {/* MOBILE & TABLET HEADER */}
      <div className="lg:hidden">
        {/* Compact Top Contact Bar */}
        <div className="bg-gradient-to-l from-[#0a4bc4] via-[#022b8e] to-[#001a66] text-white px-4 py-1.5 flex items-center justify-between text-[12px] font-bold">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="inline-flex items-center gap-1 whitespace-nowrap"
              dir="ltr"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span className="tabular-nums">{COMPANY_INFO.phone}</span>
            </a>
            <span className="h-3 w-px bg-white/30" aria-hidden="true" />
            <span className="inline-flex items-center gap-1 truncate">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{COMPANY_INFO.location}</span>
            </span>
          </div>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200 whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>واتساب</span>
          </a>
        </div>

        {/* Main Mobile Bar */}
        <div className="bg-white border-b border-[#022c8f]/10 shadow-sm px-4 py-2.5 flex items-center justify-between gap-2">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="shrink-0"
          >
            <AlAqilLogo compact />
          </a>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              aria-label="اتصال مباشر"
              className="w-10 h-10 rounded-full red-cta-gloss text-white flex items-center justify-center"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={mobileMenuOpen}
              className="w-10 h-10 rounded-xl bg-[#eef4fc] text-[#001d6e] flex items-center justify-center border border-[#022c8f]/15"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Supervision bar clearly shown on mobile */}
        <div className="bg-[#eef4fc] border-b border-[#022c8f]/10 px-4 py-1 text-center text-[11.5px] font-bold text-[#002277]">
          تحت إشراف المهندس <span className="text-[#c90d25]">عبدالعزيز داوؤد</span>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="bg-white border-b-2 border-[#022c8f] shadow-xl px-4 py-4 space-y-4">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center bg-[#edf2f9] border border-[#cbd7ea] rounded-full h-11 overflow-hidden"
            >
              <span className="pr-3.5 pl-2 text-[#001d6e]/75">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="بحث في الموقع ..."
                className="flex-1 bg-transparent text-[14px] font-semibold text-[#001d6e] focus:outline-none"
              />
              <button
                type="submit"
                className="red-cta-gloss h-full px-4 text-white font-bold text-[13px]"
              >
                بحث
              </button>
            </form>

            <nav className="grid grid-cols-2 gap-2">
              {[
                { id: "home", label: "الرئيسية" },
                { id: "services", label: "خدماتنا" },
                { id: "projects", label: "أعمالنا" },
                { id: "testimonials", label: "آراء العملاء" },
                { id: "blog", label: "المدونة" },
                { id: "contact", label: "اتصل بنا" },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`py-2.5 px-4 rounded-xl text-[14px] font-extrabold text-right transition-colors ${
                    activeSection === link.id
                      ? "bg-[#002277] text-white"
                      : "bg-[#f3f7fd] text-[#001d6e] hover:bg-[#e5eefb]"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[13px] font-bold text-[#001d6e]">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-1.5"
                dir="ltr"
              >
                <Mail className="w-4 h-4 text-[#c90d25]" />
                {COMPANY_INFO.email}
              </a>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center gap-1.5 tabular-nums"
                dir="ltr"
              >
                <Phone className="w-4 h-4 text-[#022c8f]" />
                {COMPANY_INFO.phone}
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
