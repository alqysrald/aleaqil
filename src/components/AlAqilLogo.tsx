interface AlAqilLogoProps {
  compact?: boolean;
  showSupervision?: boolean;
  className?: string;
}

export function AlAqilLogo({
  compact = false,
  showSupervision = false,
  className = "",
}: AlAqilLogoProps) {
  if (compact) {
    return (
      <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        <svg
          viewBox="0 0 110 88"
          className="h-10 w-auto shrink-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="aq-sky-c" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0e4dc9" />
              <stop offset="100%" stopColor="#001a66" />
            </linearGradient>
            <linearGradient id="aq-red-c" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f01c37" />
              <stop offset="100%" stopColor="#aa081d" />
            </linearGradient>
          </defs>
          {/* Skyscrapers */}
          <path d="M40 44V16L54 10V44Z" fill="url(#aq-sky-c)" />
          <path d="M56 44V6L70 12V44Z" fill="#002277" />
          <path d="M27 44V26L38 22V44Z" fill="#0a3ea8" />
          <rect x="44" y="20" width="2.5" height="18" fill="#dbeafe" opacity="0.7" />
          <rect x="60" y="14" width="2.5" height="24" fill="#dbeafe" opacity="0.65" />
          {/* Curved red & blue frame */}
          <path
            d="M14 54C10 38 22 24 38 21"
            stroke="url(#aq-sky-c)"
            strokeWidth="4.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M96 54C100 38 88 24 72 21"
            stroke="url(#aq-red-c)"
            strokeWidth="4.5"
            fill="none"
            strokeLinecap="round"
          />
          {/* AL Monogram roof */}
          <path
            d="M22 45L50 28L79 45"
            stroke="#ffffff"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 45L50 28L79 45"
            stroke="url(#aq-sky-c)"
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Red L shape */}
          <path
            d="M61 32H69V50H84V57H61Z"
            fill="url(#aq-red-c)"
            stroke="#fff"
            strokeWidth="1.5"
          />
          {/* House window */}
          <rect x="45" y="40" width="9" height="9" fill="#002277" rx="1" />
          <line x1="49.5" y1="40" x2="49.5" y2="49" stroke="#fff" strokeWidth="1.2" />
          <line x1="45" y1="44.5" x2="54" y2="44.5" stroke="#fff" strokeWidth="1.2" />
          {/* Blueprint roll */}
          <rect x="8" y="39" width="22" height="10" rx="4" fill="#1e5cd1" stroke="#fff" strokeWidth="1.2" />
          <ellipse cx="28" cy="44" rx="3.2" ry="5" fill="#dbeafe" stroke="#002277" strokeWidth="1" />
          {/* Base swoosh */}
          <path
            d="M16 64C35 76 75 76 94 64"
            stroke="url(#aq-sky-c)"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M26 70C42 79 68 79 84 70"
            stroke="url(#aq-red-c)"
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
        <div className="leading-none">
          <div className="text-xl font-black tracking-tight text-[#002277]">العاقل</div>
          <div className="text-[10px] font-bold text-[#c90d25] mt-0.5 whitespace-nowrap">
            جودة - دقة - احترافية
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      <div className="relative flex flex-col items-center">
        <svg
          viewBox="0 0 220 128"
          className="w-[168px] sm:w-[196px] xl:w-[218px] h-auto drop-shadow-[0_6px_14px_rgba(0,26,102,0.18)]"
          role="img"
          aria-label="شعار شركة العاقل للتخطيط والتصميم والإشراف الهندسي"
        >
          <defs>
            <linearGradient id="aq-tower-dark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0e4dc9" />
              <stop offset="55%" stopColor="#012475" />
              <stop offset="100%" stopColor="#00164d" />
            </linearGradient>
            <linearGradient id="aq-tower-mid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e6ef0" />
              <stop offset="100%" stopColor="#002277" />
            </linearGradient>
            <linearGradient id="aq-red-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f5223e" />
              <stop offset="100%" stopColor="#a8061c" />
            </linearGradient>
            <linearGradient id="aq-hat-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>

          {/* Soft white backing glow for crisp contrast over clouds */}
          <ellipse cx="110" cy="84" rx="92" ry="40" fill="#ffffff" opacity="0.82" />

          {/* Skyscraper cluster */}
          <path d="M76 74V26L96 15V74Z" fill="url(#aq-tower-dark)" stroke="#fff" strokeWidth="1.2" />
          <path d="M96 15L108 21V74H96Z" fill="#0b3ca6" />
          <path d="M108 74V6L128 16V74Z" fill="url(#aq-tower-mid)" stroke="#fff" strokeWidth="1.2" />
          <path d="M128 16L144 25V74H128Z" fill="#002277" />
          <path d="M62 74V40L76 34V74Z" fill="#0a3ea8" />
          {/* Tower vertical glass mullions */}
          <rect x="82" y="29" width="2.5" height="32" fill="#e0f2fe" opacity="0.8" />
          <rect x="88" y="25" width="2" height="36" fill="#e0f2fe" opacity="0.55" />
          <rect x="113" y="18" width="3" height="42" fill="#e0f2fe" opacity="0.85" />
          <rect x="120" y="22" width="2.5" height="38" fill="#e0f2fe" opacity="0.6" />
          <rect x="134" y="29" width="2.5" height="30" fill="#e0f2fe" opacity="0.55" />

          {/* Dynamic outer blue arc (right/bottom) and red arc (left/top) */}
          <path
            d="M36 96C20 82 21 56 44 43"
            stroke="url(#aq-tower-dark)"
            strokeWidth="5.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M184 96C200 82 199 56 174 43"
            stroke="url(#aq-red-grad)"
            strokeWidth="5.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M28 104C60 124 160 124 192 104"
            stroke="#002277"
            strokeWidth="4.5"
            fill="none"
            strokeLinecap="round"
          />

          {/* Rolled blueprints on the left side */}
          <g transform="rotate(-12 46 58)">
            <rect
              x="22"
              y="47"
              width="48"
              height="18"
              rx="6"
              fill="#1d5ad6"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <line x1="30" y1="53" x2="56" y2="53" stroke="#bae6fd" strokeWidth="1.2" opacity="0.85" />
            <line x1="30" y1="58" x2="54" y2="58" stroke="#bae6fd" strokeWidth="1" opacity="0.7" />
            <ellipse cx="66" cy="56" rx="5.5" ry="9" fill="#e0f2fe" stroke="#002277" strokeWidth="1.5" />
            <path d="M65 51a4 5 0 1 1 0 10" fill="none" stroke="#002277" strokeWidth="1.2" />
          </g>

          {/* White Safety Helmet on the right side */}
          <g transform="translate(148, 34) rotate(14)">
            <path
              d="M6 26C6 12 16 4 28 4C40 4 50 12 50 26Z"
              fill="url(#aq-hat-grad)"
              stroke="#0a3ea8"
              strokeWidth="1.8"
            />
            <path d="M26 4V26" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
            <path
              d="M2 26H54C56 26 57 30 52 31H4C-1 30 0 26 2 26Z"
              fill="#e2e8f0"
              stroke="#002277"
              strokeWidth="1.5"
            />
          </g>

          {/* Geometric AL Roof Monogram */}
          <path
            d="M52 74L103 42L152 74"
            stroke="#ffffff"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M52 74L103 42L152 74"
            stroke="url(#aq-tower-dark)"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Bold blue A stroke */}
          <path
            d="M65 76L95 50H107L83 76Z"
            fill="url(#aq-tower-dark)"
            stroke="#ffffff"
            strokeWidth="2"
          />
          {/* Bold red L building corner */}
          <path
            d="M119 46H134V66H158V76H119Z"
            fill="url(#aq-red-grad)"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Small house 4-pane window */}
          <rect x="97" y="54" width="14" height="14" fill="#002277" stroke="#ffffff" strokeWidth="1.5" rx="1" />
          <line x1="104" y1="54" x2="104" y2="68" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="97" y1="61" x2="111" y2="61" stroke="#ffffff" strokeWidth="1.5" />

          {/* Arabic wordmark pill backing */}
          <text
            x="110"
            y="108"
            textAnchor="middle"
            fontFamily="Cairo, sans-serif"
            fontWeight="900"
            fontSize="43"
            fill="#002277"
            stroke="#ffffff"
            strokeWidth="6"
            paintOrder="stroke fill"
          >
            العاقل
          </text>
        </svg>

        {/* Slogan line matching screenshot */}
        <div className="flex items-center justify-center gap-2 -mt-2 relative z-10">
          <span className="h-[2.5px] w-5 rounded-full bg-[#c90d25]" />
          <span className="text-[12px] sm:text-[13px] font-extrabold text-[#001a66] whitespace-nowrap">
            جودة - دقة - احترافية
          </span>
          <span className="h-[2.5px] w-5 rounded-full bg-[#c90d25]" />
        </div>

        {showSupervision && (
          <div className="mt-1 px-2.5 py-0.5 rounded-full bg-white/90 shadow-xs border border-[#022c8f]/15 text-[10.5px] font-bold text-[#002277] whitespace-nowrap">
            تحت إشراف المهندس <span className="text-[#c90d25]">عبدالعزيز داوؤد</span>
          </div>
        )}
      </div>
    </div>
  );
}
