import React from "react";
import { Phone } from "lucide-react";

// Free Consultation Banner
// Visible on tablet and mobile (usage site controls visibility)
// 2-column layout on tablet, compact single-row on mobile
export default function FreeConsultationBanner() {
  return (
    <div
      className="bg-[#E8F9ED] rounded-[22px] shadow-[0_8px_24px_rgba(0,0,0,0.06)] w-full md:w-4/5 mx-auto p-4 md:p-6"
      suppressHydrationWarning={true}
    >
      {/* Layout: mobile flex row (text left, illustration right), tablet grid two columns */}
      <div className="flex md:grid md:grid-cols-[1fr_auto] items-center md:items-start gap-4 md:gap-6" suppressHydrationWarning={true}>
        {/* Left Column: Text + Button */}
        <div className="flex-1" suppressHydrationWarning={true}>
          <h3 className="text-[19px] md:text-[20px] font-bold text-[#0A7A32]" suppressHydrationWarning={true}>
            Free Consultation
          </h3>
          <p className="text-[14px] md:text-[15px] text-[#444] leading-[1.4] mt-1" suppressHydrationWarning={true}>
            Get free support from our customer service
          </p>

          <div className="mt-3 md:mt-4" suppressHydrationWarning={true}>
            <a
              href="tel:+919999999999"
              className="inline-flex items-center gap-2 bg-[#19A960] text-white rounded-full px-4 md:px-5 py-2 md:py-2.5 shadow-[0_6px_14px_rgba(25,169,96,0.25)] hover:bg-[#0DA653] transition-colors"
              suppressHydrationWarning={true}
            >
              <Phone className="w-4 h-4" suppressHydrationWarning={true} />
              <span className="text-[14px] md:text-[15px] font-semibold" suppressHydrationWarning={true}>Call Now</span>
            </a>
          </div>
        </div>

        {/* Right Column: Illustration (inline SVG) */}
        <div className="shrink-0" suppressHydrationWarning={true}>
          <div className="w-[80px] h-[80px] md:w-[110px] md:h-[110px] relative" suppressHydrationWarning={true}>
            {/* Desk */}
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
              suppressHydrationWarning={true}
            >
              {/* Background accents */}
              <circle cx="20" cy="20" r="6" fill="#C7F3D5" suppressHydrationWarning={true} />
              <circle cx="100" cy="26" r="5" fill="#FFE3B3" suppressHydrationWarning={true} />
              <circle cx="95" cy="95" r="6" fill="#E0D7FF" suppressHydrationWarning={true} />

              {/* Table */}
              <rect x="18" y="70" width="84" height="10" rx="5" fill="#A4D8B5" suppressHydrationWarning={true} />
              <rect x="22" y="80" width="76" height="8" rx="4" fill="#8CCFA4" suppressHydrationWarning={true} />

              {/* Person */}
              {/* Head */}
              <circle cx="52" cy="52" r="8" fill="#FFB98A" suppressHydrationWarning={true} />
              {/* Body */}
              <path d="M45 60 Q52 62 60 60 L64 78 L40 78 Z" fill="#7AA7FF" suppressHydrationWarning={true} />
              {/* Chair */}
              <rect x="34" y="66" width="6" height="20" rx="3" fill="#A9B2C8" suppressHydrationWarning={true} />

              {/* Laptop */}
              <rect x="60" y="58" width="22" height="14" rx="3" fill="#FFFFFF" stroke="#CBD5E1" suppressHydrationWarning={true} />
              <rect x="62" y="60" width="18" height="10" rx="2" fill="#F3F4F6" suppressHydrationWarning={true} />

              {/* Communication icons */}
              {/* Phone bubble */}
              <g suppressHydrationWarning={true}>
                <rect x="85" y="44" width="22" height="14" rx="7" fill="#E6F7E8" stroke="#C7F3D5" suppressHydrationWarning={true} />
                <path d="M92 48 L94 48 C95 48 96 49 96 50 L96 52 C96 53 95 54 94 54 L92 54" stroke="#19A960" strokeWidth="2" fill="none" suppressHydrationWarning={true} />
              </g>
              {/* Message bubble */}
              <g suppressHydrationWarning={true}>
                <rect x="16" y="36" width="24" height="14" rx="7" fill="#F6F0FF" stroke="#E0D7FF" suppressHydrationWarning={true} />
                <circle cx="22" cy="43" r="2" fill="#9B8CF4" suppressHydrationWarning={true} />
                <circle cx="27" cy="43" r="2" fill="#9B8CF4" suppressHydrationWarning={true} />
                <circle cx="32" cy="43" r="2" fill="#9B8CF4" suppressHydrationWarning={true} />
              </g>
              {/* Info icon */}
              <g suppressHydrationWarning={true}>
                <circle cx="92" cy="92" r="8" fill="#FFE3B3" suppressHydrationWarning={true} />
                <text x="92" y="95" textAnchor="middle" fontSize="10" fill="#D99000" fontFamily="Inter, ui-sans-serif" suppressHydrationWarning={true}>i</text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}