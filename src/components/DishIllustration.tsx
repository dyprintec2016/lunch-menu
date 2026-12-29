import { useEffect, useState } from 'react';
import type { MenuId } from '../data/menus';

interface DishIllustrationProps {
  menuId: MenuId | null;
  menuName?: string;
  imageSrc?: string;
  accentBg?: string;
  accentStroke?: string;
}

export function DishIllustration({
  menuId,
  menuName,
  imageSrc,
  accentBg = '#F1F3F6',
  accentStroke = '#556070',
}: DishIllustrationProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useEffect(() => {
    setFailedSrc(null);
  }, [imageSrc]);

  const showPhoto = Boolean(imageSrc && failedSrc !== imageSrc);

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden transition-colors duration-200 ${
        showPhoto
          ? 'h-48 w-48 rounded-[28px] shadow-[0_12px_28px_-14px_rgba(22,25,31,0.3)] ring-1 ring-black/6 sm:h-56 sm:w-56'
          : menuId
            ? 'h-48 w-48 rounded-[28px] shadow-[0_12px_28px_-16px_rgba(22,25,31,0.18)] ring-1 ring-black/5 sm:h-56 sm:w-56'
            : 'h-28 w-28 rounded-full'
      }`}
      style={{ backgroundColor: accentBg }}
    >
      {showPhoto ? (
        <img
          src={imageSrc}
          alt={menuName ? `${menuName} 사진` : '추천 메뉴 사진'}
          referrerPolicy="no-referrer"
          onError={() => setFailedSrc(imageSrc ?? null)}
          className="h-full w-full object-cover"
        />
      ) : (
        <svg
          width={menuId ? '184' : '68'}
          height={menuId ? '184' : '68'}
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <g stroke={accentStroke} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="80" cy="84" r="42" fill="#FFFFFF" />
            <circle cx="80" cy="84" r="27" strokeDasharray="7 7" opacity="0.45" />
            <path d="M55 34v30" />
            <path d="M65 34v30" opacity="0.6" />
            <path d="M105 34c0 12.5-6 20-6 30" />
            <path d="M105 34c0 12.5 6 20 6 30" opacity="0.6" />
          </g>
        </svg>
      )}
    </div>
  );
}
