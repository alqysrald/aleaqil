import { useState, useEffect, useCallback } from "react";
import { ChevronRight, ChevronLeft, Compass, HardHat } from "lucide-react";
import {
  HERO_SLIDES,
  CORE_HERO_SERVICES,
  COMPANY_INFO,
  ServiceItem,
} from "../data/siteData";
import { BlueprintIcon } from "./Icons";

interface HeroSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function HeroSection({ onSelectService }: HeroSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(nextSlide, 6500);
    return () => window.clearInterval(timer);
  }, [paused, nextSlide]);

  const activeSlide = HERO_SLIDES[currentIndex];

  const renderServiceIcon = (key: ServiceItem["iconKey"]) => {
    switch (key) {
      case "compass":
        return <Compass className="w-10 h-10 sm:w-11 sm:h-11 text-[#022c8f] stroke-[1.9]" />;
      case "blueprint":
        return <BlueprintIcon className="w-10 h-10 sm:w-11 sm:h-11" />;
      default:
        return <HardHat className="w-10 h-10 sm:w-11 sm:h-11 text-[#022c8f] stroke-[2]" />;
    }
  };

  return (
    <section
      id="home"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full overflow-hidden bg-[#0a3fa8]"
    >
      {/* Full-bleed responsive slider backdrop */}
      <div className="relative min-h-[540px] sm:min-h-[570px] lg:min-h-[520px] xl:min-h-[565px] w-full flex flex-col justify-between">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
              idx === currentIndex ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          />
        ))}

        {/* Measured bright sky-blue atmospheric gradient on the right side for ultra crisp Arabic typography matching the screenshot */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#e7f2ff]/92 via-[#bfe0ff]/60 to-transparent lg:from-[#eff6ff]/82 lg:via-[#c8e3ff]/42 lg:to-transparent"
          aria-hidden="true"
        />
        {/* Subtle bottom contrast gradient for water/curve transition */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#001d6e]/70 via-[#001d6e]/15 to-transparent"
          aria-hidden="true"
        />

        {/* Circular Slider Controls (left & right edges matching screenshot) */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="الشريحة السابقة"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#0a1a33]/65 hover:bg-[#002277] border-2 border-white/85 text-white flex items-center justify-center shadow-lg transition-all"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="الشريحة التالية"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#0a1a33]/65 hover:bg-[#002277] border-2 border-white/85 text-white flex items-center justify-center shadow-lg transition-all"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Main Hero Content Container */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-14 pt-10 sm:pt-12 lg:pt-16 pb-20 lg:pb-16 flex-1 flex flex-col justify-center">
          <div className="w-full lg:w-[50%] xl:w-[46%] lg:mr-0 lg:ml-auto flex flex-col items-center lg:items-center text-center">
            {/* Giant Royal Blue Wordmark */}
            <h1 className="hero-headline-stroke text-[clamp(3.3rem,6.5vw,5.4rem)] font-black leading-[1.02] text-[#002994] tracking-tight lg:mt-4">
              {activeSlide.brandTitle}
            </h1>

            {/* Crimson Red + Deep Navy Headline */}
            <p className="hero-subline-stroke mt-1 text-[clamp(1.65rem,3vw,2.55rem)] font-black leading-[1.2] text-[#c90d25]">
              {activeSlide.headlineRed}
            </p>
            <p className="hero-subline-stroke text-[clamp(1.55rem,2.8vw,2.45rem)] font-black leading-[1.2] text-[#001d6e]">
              {activeSlide.headlineNavy}
            </p>

            {/* Curved Red Brush Swoosh Underline matching screenshot */}
            <svg
              viewBox="0 0 280 22"
              className="w-56 sm:w-72 h-auto mt-1"
              aria-hidden="true"
            >
              <path
                d="M12 18C90 3 190 2 268 13C196 9 94 12 12 18Z"
                fill="url(#hero-swoosh-red)"
              />
              <defs>
                <linearGradient id="hero-swoosh-red" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#9f071a" />
                  <stop offset="50%" stopColor="#ee1c38" />
                  <stop offset="100%" stopColor="#c90d25" />
                </linearGradient>
              </defs>
            </svg>

            {/* Supervision Attribution clearly integrated */}
            <div className="mt-2 px-4 py-1 rounded-full bg-white/88 shadow-[0_4px_14px_rgba(0,26,102,0.14)] border border-[#022c8f]/15 text-[12.5px] sm:text-[13.5px] font-extrabold text-[#001d6e] whitespace-nowrap">
              {COMPANY_INFO.supervision}
            </div>

            {/* 3 Frosted White Hero Service Cards (تصميم - تخطيط - بناء) */}
            <div className="mt-5 sm:mt-6 grid grid-cols-3 gap-2.5 sm:gap-3.5 w-full max-w-[490px]">
              {CORE_HERO_SERVICES.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => onSelectService(srv)}
                  className="glass-service-card group rounded-2xl px-2 py-3.5 sm:px-3.5 sm:py-4 flex flex-col items-center justify-center text-center border border-white/95 hover:-translate-y-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c90d25]"
                >
                  <div className="mb-1.5 transition-transform duration-200 group-hover:scale-110">
                    {renderServiceIcon(srv.iconKey)}
                  </div>
                  <span className="text-[16px] sm:text-[19px] font-black text-[#001d6e] leading-tight">
                    {srv.title}
                  </span>
                  <span className="text-[10.5px] sm:text-[12px] font-bold text-[#1e3a8a]/85 mt-0.5 leading-snug">
                    {srv.shortSubtitle}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom-Left Glossy Navy Curved Wave Banner matching screenshot */}
        <div
          className="relative sm:absolute sm:bottom-5 sm:left-0 z-10 w-full sm:w-[320px] md:w-[380px] lg:w-[410px] pointer-events-none"
          aria-hidden="false"
        >
          <div className="relative bg-gradient-to-l from-[#022a8f] via-[#001d6e] to-[#00144c] px-6 py-4 sm:py-5 sm:rounded-tr-[56px] sm:rounded-br-[18px] shadow-[0_10px_28px_rgba(0,16,64,0.4)] border-t border-white/25 overflow-hidden">
            {/* Glossy wave highlight */}
            <div
              className="pointer-events-none absolute -top-6 -left-6 w-48 h-24 rounded-full bg-white/12 blur-md"
              aria-hidden="true"
            />
            <p className="relative text-center text-white font-bold text-[17px] sm:text-[20px] leading-snug italic">
              مع العاقل ..
              <br />
              بناء أجمل لمستقبل أفضل
            </p>
            <div className="relative mt-1.5 flex justify-center">
              <svg viewBox="0 0 210 14" className="w-44 h-auto" aria-hidden="true">
                <path
                  d="M6 12C65 2 145 1 204 8C145 6 70 8 6 12Z"
                  fill="#ee1c38"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Small clean slide pagination indicators */}
        <div className="hidden sm:flex items-center gap-2 absolute bottom-4 right-1/2 translate-x-1/2 z-20">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`عرض الشريحة ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === currentIndex
                  ? "w-7 bg-[#c90d25] ring-2 ring-white/80"
                  : "w-2 bg-white/75 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
