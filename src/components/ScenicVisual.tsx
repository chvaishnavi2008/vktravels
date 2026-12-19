import React, { useState } from 'react';
import { ScenicTheme } from '../types/travel';

interface ScenicVisualProps {
  imageSrc?: string;
  alt: string;
  theme: ScenicTheme;
  seed?: number;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  labelOverlay?: string;
}

const PALETTES = [
  { skyTop: '#35245F', skyBot: '#087EAA', hill1: '#0A92C4', hill2: '#35245F', hill3: '#241843', accent: '#E8D9A8' },
  { skyTop: '#241843', skyBot: '#087EAA', hill1: '#066287', hill2: '#35245F', hill3: '#1B1233', accent: '#E8D9A8' },
  { skyTop: '#087EAA', skyBot: '#EBF1F8', hill1: '#066287', hill2: '#35245F', hill3: '#241843', accent: '#E8D9A8' },
  { skyTop: '#35245F', skyBot: '#0A92C4', hill1: '#087EAA', hill2: '#35245F', hill3: '#241843', accent: '#E8D9A8' },
  { skyTop: '#087EAA', skyBot: '#A8D8EA', hill1: '#066287', hill2: '#35245F', hill3: '#241843', accent: '#E8D9A8' },
  { skyTop: '#35245F', skyBot: '#EBF1F8', hill1: '#087EAA', hill2: '#35245F', hill3: '#241843', accent: '#E8D9A8' },
];

export const ScenicVisual: React.FC<ScenicVisualProps> = ({
  imageSrc,
  alt,
  theme,
  seed = 1,
  className = '',
  imageClassName = '',
  priority = false,
  labelOverlay,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const p = PALETTES[Math.abs(seed) % PALETTES.length];
  const gradId = `scenic-${theme}-${seed}`;

  if (imageSrc && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#35245F] ${className}`}>
        <img
          src={imageSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full ${/\bobject-(contain|cover|fill|none|scale-down)\b/.test(imageClassName) ? '' : 'object-cover'} transition-transform duration-500 ease-out ${imageClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden select-none bg-[#35245F] ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full block"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.skyTop} />
            <stop offset="100%" stopColor={p.skyBot} />
          </linearGradient>
          <radialGradient id={`${gradId}-sun`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={p.accent} stopOpacity="0.92" />
            <stop offset="60%" stopColor={p.accent} stopOpacity="0.22" />
            <stop offset="100%" stopColor={p.accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="800" height="500" fill={`url(#${gradId})`} />

        {/* Atmospheric solar/lunar glow */}
        <circle
          cx={theme === 'city-skyline' ? 620 : 220 + ((seed * 53) % 360)}
          cy={theme === 'tropical-lagoon' ? 175 : 145}
          r="150"
          fill={`url(#${gradId}-sun)`}
        />
        <circle
          cx={theme === 'city-skyline' ? 620 : 220 + ((seed * 53) % 360)}
          cy={theme === 'tropical-lagoon' ? 175 : 145}
          r="34"
          fill={p.accent}
          opacity="0.88"
        />

        {/* Theme-specific landscape architecture */}
        {theme === 'temple-gopuram' && (
          <>
            <path d="M0 360 Q200 290 430 340 T800 320 L800 500 L0 500 Z" fill={p.hill1} opacity="0.65" />
            {/* Layered temple gopuram silhouette */}
            <g transform="translate(335, 165)" fill={p.hill3}>
              <rect x="20" y="135" width="90" height="80" />
              <polygon points="15,135 115,135 105,105 25,105" />
              <polygon points="24,105 106,105 97,78 33,78" />
              <polygon points="32,78 98,78 90,54 40,54" />
              <polygon points="40,54 90,54 83,34 47,34" />
              <polygon points="47,34 83,34 75,18 55,18" />
              <circle cx="65" cy="12" r="5" fill={p.accent} />
            </g>
            <path d="M0 400 Q260 365 540 395 T800 385 L800 500 L0 500 Z" fill={p.hill2} />
            <path d="M0 440 Q320 420 800 448 L800 500 L0 500 Z" fill={p.hill3} />
          </>
        )}

        {(theme === 'eastern-ghats' || theme === 'tea-gardens') && (
          <>
            <path d="M0 280 C160 220 280 270 460 235 C620 205 700 250 800 225 L800 500 L0 500 Z" fill={p.hill1} opacity="0.72" />
            <path d="M0 340 C190 290 360 355 560 305 C690 275 745 310 800 295 L800 500 L0 500 Z" fill={p.hill2} opacity="0.88" />
            {/* Tea / coffee terrace contour lines */}
            <path d="M0 390 Q240 345 480 390 T800 375" fill="none" stroke={p.accent} strokeWidth="2" opacity="0.28" />
            <path d="M0 415 Q260 375 520 415 T800 405" fill="none" stroke={p.accent} strokeWidth="1.5" opacity="0.22" />
            <path d="M0 420 C250 380 510 435 800 395 L800 500 L0 500 Z" fill={p.hill3} />
          </>
        )}

        {(theme === 'himalayan-peaks' || theme === 'alpine-lake') && (
          <>
            <polygon points="0,330 140,190 280,310 430,150 580,295 705,175 800,275 800,500 0,500" fill={p.hill1} />
            {/* Snow crest highlights */}
            <polygon points="430,150 480,200 442,192 415,212 388,195" fill="#F5F8FC" opacity="0.45" />
            <polygon points="140,190 185,235 150,226 125,244 102,226" fill="#F5F8FC" opacity="0.35" />
            <polygon points="705,175 745,218 712,208 688,224 668,208" fill="#F5F8FC" opacity="0.35" />
            <path d="M0 355 Q300 330 600 360 T800 350 L800 500 L0 500 Z" fill={p.hill2} />
            <rect x="0" y="395" width="800" height="105" fill={p.hill3} opacity="0.92" />
            {theme === 'alpine-lake' && (
              <ellipse cx="400" cy="438" rx="340" ry="28" fill={p.skyBot} opacity="0.35" />
            )}
          </>
        )}

        {(theme === 'coastal-palm' || theme === 'tropical-lagoon' || theme === 'island-cliff') && (
          <>
            <path d="M0 335 Q400 322 800 335 L800 500 L0 500 Z" fill={p.hill2} opacity="0.8" />
            <path d="M0 368 Q220 358 480 370 T800 364 L800 500 L0 500 Z" fill={p.hill1} opacity="0.55" />
            {/* Curved shoreline / cliff */}
            <path d="M0 418 C220 398 460 442 800 410 L800 500 L0 500 Z" fill={p.hill3} />
            {/* Stylized palm / cliff foliage */}
            <g stroke={p.hill3} strokeWidth="6" fill="none" strokeLinecap="round">
              <path d="M115 435 Q128 345 162 285" />
              <path d="M675 432 Q658 355 628 298" />
            </g>
            <g fill={p.hill3}>
              <path d="M162 285 Q120 265 95 292 Q132 288 162 285 Z" />
              <path d="M162 285 Q195 258 225 280 Q188 282 162 285 Z" />
              <path d="M162 285 Q150 245 178 242 Q170 268 162 285 Z" />
              <path d="M628 298 Q592 276 570 302 Q602 299 628 298 Z" />
              <path d="M628 298 Q662 275 685 298 Q656 296 628 298 Z" />
            </g>
          </>
        )}

        {(theme === 'desert-palace' || theme === 'heritage-ruins') && (
          <>
            <path d="M0 350 Q210 310 430 355 T800 340 L800 500 L0 500 Z" fill={p.hill1} opacity="0.7" />
            {/* Heritage dome & archway pavilion */}
            <g transform="translate(260, 215)" fill={p.hill3} opacity="0.92">
              <rect x="20" y="95" width="240" height="90" />
              <path d="M90 95 Q140 25 190 95 Z" />
              <path d="M40 95 Q62 55 84 95 Z" />
              <path d="M196 95 Q218 55 240 95 Z" />
              <rect x="137" y="18" width="6" height="22" fill={p.accent} />
            </g>
            <path d="M0 405 Q290 385 570 412 T800 398 L800 500 L0 500 Z" fill={p.hill3} />
          </>
        )}

        {theme === 'waterfall-mist' && (
          <>
            <path d="M0 240 L290 260 L330 430 L0 440 Z" fill={p.hill2} />
            <path d="M465 255 L800 225 L800 445 L440 430 Z" fill={p.hill2} />
            {/* Vertical cascade ribbons */}
            <rect x="330" y="255" width="26" height="175" rx="6" fill="#F5F8FC" opacity="0.65" />
            <rect x="372" y="255" width="18" height="175" rx="5" fill="#F5F8FC" opacity="0.52" />
            <rect x="405" y="260" width="24" height="170" rx="6" fill="#F5F8FC" opacity="0.6" />
            <ellipse cx="382" cy="432" rx="145" ry="22" fill="#F5F8FC" opacity="0.32" />
            <path d="M0 435 Q400 412 800 438 L800 500 L0 500 Z" fill={p.hill3} />
          </>
        )}

        {theme === 'city-skyline' && (
          <>
            <g fill={p.hill2} opacity="0.85">
              <rect x="80" y="220" width="55" height="200" />
              <rect x="150" y="170" width="48" height="250" />
              <rect x="215" y="205" width="64" height="215" />
              <rect x="300" y="135" width="52" height="285" />
              <rect x="375" y="185" width="60" height="235" />
              <rect x="455" y="145" width="46" height="275" />
              <rect x="520" y="210" width="70" height="210" />
              <rect x="615" y="180" width="54" height="240" />
            </g>
            {/* Illuminated architectural windows */}
            <g fill={p.accent} opacity="0.55">
              <rect x="315" y="160" width="6" height="190" />
              <rect x="332" y="160" width="6" height="190" />
              <rect x="470" y="170" width="14" height="8" />
              <rect x="470" y="190" width="14" height="8" />
              <rect x="164" y="195" width="18" height="6" />
            </g>
            <rect x="0" y="385" width="800" height="115" fill={p.hill3} />
            <line x1="0" y1="385" x2="800" y2="385" stroke={p.accent} strokeWidth="1.5" opacity="0.35" />
          </>
        )}

        {(theme === 'sedan-profile' ||
          theme === 'suv-profile' ||
          theme === 'innova-profile' ||
          theme === 'tempo-profile') && (
          <>
            <path d="M0 320 Q220 265 460 305 T800 285 L800 500 L0 500 Z" fill={p.hill1} opacity="0.72" />
            <rect x="0" y="370" width="800" height="130" fill={p.hill3} />
            <line x1="0" y1="428" x2="800" y2="428" stroke={p.accent} strokeDasharray="24 18" strokeWidth="2.5" opacity="0.45" />
            {/* Clean architectural vehicle silhouette */}
            <g transform="translate(215, 295)">
              {theme === 'sedan-profile' && (
                <path
                  d="M25 85 L45 55 L115 35 L235 35 L295 55 L350 68 L355 95 L20 95 Z"
                  fill="#F5F8FC"
                  opacity="0.92"
                />
              )}
              {theme === 'suv-profile' && (
                <path
                  d="M25 90 L38 42 L105 25 L275 25 L325 52 L355 62 L355 95 L22 95 Z"
                  fill="#F5F8FC"
                  opacity="0.92"
                />
              )}
              {theme === 'innova-profile' && (
                <path
                  d="M22 92 L42 36 L118 22 L292 22 L336 52 L358 64 L358 95 L22 95 Z"
                  fill="#F5F8FC"
                  opacity="0.92"
                />
              )}
              {theme === 'tempo-profile' && (
                <path
                  d="M20 92 L28 18 L310 18 L345 48 L360 66 L360 95 L20 95 Z"
                  fill="#F5F8FC"
                  opacity="0.92"
                />
              )}
              <circle cx="92" cy="96" r="22" fill={p.hill2} stroke={p.accent} strokeWidth="4" />
              <circle cx="288" cy="96" r="22" fill={p.hill2} stroke={p.accent} strokeWidth="4" />
            </g>
          </>
        )}
      </svg>

      {labelOverlay && (
        <span className="pointer-events-none absolute bottom-3 left-3 text-[11px] font-medium tracking-wide text-[#F5F8FC]/80">
          {labelOverlay}
        </span>
      )}
    </div>
  );
};
