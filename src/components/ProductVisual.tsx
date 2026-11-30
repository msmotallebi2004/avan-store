import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export type AtelierVectorKey = 'bolero-cape' | 'hair-accessories' | 'toddler-silhouette';

export interface ProductVisualProps {
  src?: string;
  alt: string;
  objectPosition?: string;
  scale?: number;
  imageFilter?: string;
  vectorKey?: AtelierVectorKey;
  vectorView?: 'front' | 'angle' | 'detail' | 'kit';
  accentColor?: string;
  className?: string;
  imgClassName?: string;
}

function AtelierVectorFashion({
  vectorKey,
  vectorView = 'front',
  accentColor = '#8C6726',
}: {
  vectorKey: AtelierVectorKey;
  vectorView?: 'front' | 'angle' | 'detail' | 'kit';
  accentColor?: string;
}) {
  if (vectorKey === 'bolero-cape') {
    const isBlush = accentColor.toLowerCase().includes('e6') || accentColor.toLowerCase().includes('d9');
    const fabricLight = isBlush ? '#FCE7EA' : '#FAF5EE';
    const fabricMid = isBlush ? '#F3CFD5' : '#EFE5D5';
    const trimColor = '#8C6726';

    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="boleroBg" cx="50%" cy="45%" r="62%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F8EFF0" />
          </radialGradient>
          <linearGradient id="boleroFabric" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={fabricLight} />
            <stop offset="100%" stopColor={fabricMid} />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#boleroBg)" />
        <ellipse cx="200" cy="246" rx="100" ry="15" fill="#4A2D34" opacity="0.08" />
        {vectorView === 'detail' ? (
          <g transform="translate(80, 35)">
            <path
              d="M45 65 C65 30, 175 30, 195 65 L210 155 C160 175, 80 175, 30 155 Z"
              fill="url(#boleroFabric)"
              stroke={trimColor}
              strokeWidth="2.5"
            />
            <path d="M90 48 Q120 82 150 48" fill="none" stroke={trimColor} strokeWidth="2" />
            <circle cx="120" cy="84" r="7" fill="#FFFFFF" stroke={trimColor} strokeWidth="2" />
            <circle cx="102" cy="78" r="4.5" fill="#FFFFFF" stroke={trimColor} strokeWidth="1.5" />
            <circle cx="138" cy="78" r="4.5" fill="#FFFFFF" stroke={trimColor} strokeWidth="1.5" />
            <circle cx="88" cy="68" r="3.5" fill="#FFFFFF" stroke={trimColor} strokeWidth="1.5" />
            <circle cx="152" cy="68" r="3.5" fill="#FFFFFF" stroke={trimColor} strokeWidth="1.5" />
          </g>
        ) : (
          <g transform="translate(85, 35)">
            <rect x="109" y="182" width="12" height="45" rx="4" fill="#9E7B3B" />
            <ellipse cx="115" cy="228" rx="34" ry="7" fill="#B5914D" />
            <path
              d="M78 46 Q115 36 152 46 L186 76 L194 148 L158 154 L152 102 L144 150 Q115 156 86 150 L78 102 L72 154 L36 148 L44 76 Z"
              fill="url(#boleroFabric)"
              stroke={trimColor}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M88 52 Q115 86 142 52" fill="none" stroke={trimColor} strokeWidth="1.8" />
            <circle cx="115" cy="84" r="5" fill="#FFFFFF" stroke={trimColor} strokeWidth="1.8" />
            <path d="M115 89 L102 106 M115 89 L128 106" stroke={trimColor} strokeWidth="1.8" strokeLinecap="round" />
          </g>
        )}
      </svg>
    );
  }

  if (vectorKey === 'hair-accessories') {
    const isVelvet = accentColor.toLowerCase().includes('6d') || accentColor.toLowerCase().includes('7a');
    const ribbonMain = isVelvet ? '#7A283B' : '#C87988';
    const goldAccent = '#8C6726';

    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="accBg" cx="50%" cy="45%" r="62%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F9EFF1" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="url(#accBg)" />
        <ellipse cx="200" cy="244" rx="112" ry="15" fill="#4A2D34" opacity="0.08" />
        {vectorView === 'angle' ? (
          <g transform="translate(80, 48)">
            <path
              d="M40 120 C40 45, 200 45, 200 120"
              fill="none"
              stroke={ribbonMain}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="80" cy="65" r="9" fill="#FFFFFF" stroke={goldAccent} strokeWidth="2" />
            <circle cx="120" cy="54" r="11" fill="#FFFFFF" stroke={goldAccent} strokeWidth="2" />
            <circle cx="160" cy="65" r="9" fill="#FFFFFF" stroke={goldAccent} strokeWidth="2" />
            <circle cx="100" cy="57" r="5" fill={goldAccent} opacity="0.7" />
            <circle cx="140" cy="57" r="5" fill={goldAccent} opacity="0.7" />
          </g>
        ) : (
          <g transform="translate(85, 38)">
            <path
              d="M52 115 C52 45, 178 45, 178 115"
              fill="none"
              stroke={goldAccent}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="92" cy="64" r="7" fill="#FFFFFF" stroke={goldAccent} strokeWidth="1.8" />
            <circle cx="115" cy="57" r="9" fill="#FFFFFF" stroke={goldAccent} strokeWidth="1.8" />
            <circle cx="138" cy="64" r="7" fill="#FFFFFF" stroke={goldAccent} strokeWidth="1.8" />
            <g transform="translate(55, 132)">
              <path d="M60 24 C32 2, 12 18, 22 36 C32 52, 52 38, 60 28 Z" fill={ribbonMain} opacity="0.9" />
              <path d="M60 24 C88 2, 108 18, 98 36 C88 52, 68 38, 60 28 Z" fill={ribbonMain} opacity="0.9" />
              <path d="M56 32 L38 72 M64 32 L82 72" stroke={ribbonMain} strokeWidth="7" strokeLinecap="round" />
              <circle cx="60" cy="26" r="8" fill={goldAccent} />
              <circle cx="60" cy="26" r="4" fill="#FFFDF8" />
            </g>
          </g>
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id="silBg" cx="50%" cy="45%" r="62%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F9EFF1" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#silBg)" />
      <g transform="translate(110, 26)">
        <rect x="85" y="196" width="10" height="44" rx="4" fill="#9E7B3B" />
        <ellipse cx="90" cy="240" rx="34" ry="7" fill="#B5914D" />
        <path
          d="M66 44 Q90 36 114 44 L132 76 L114 106 L154 196 Q90 212 26 196 L66 106 L48 76 Z"
          fill="#FCE7EA"
          stroke="#8C6726"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M66 106 L114 106" stroke="#8C6726" strokeWidth="4" />
        <circle cx="90" cy="106" r="6" fill="#8C6726" />
      </g>
    </svg>
  );
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  src,
  alt,
  objectPosition = '50% 50%',
  scale = 1,
  imageFilter,
  vectorKey,
  vectorView,
  accentColor,
  className = '',
  imgClassName = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (vectorKey) {
    return (
      <div className={`relative overflow-hidden bg-[#FAF2F3] ${className}`}>
        <AtelierVectorFashion
          vectorKey={vectorKey}
          vectorView={vectorView}
          accentColor={accentColor}
        />
      </div>
    );
  }

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-2 bg-[#FAF2F3] text-[var(--brand-muted)] p-4 text-center ${className}`}
      >
        <Sparkles className="w-8 h-8 opacity-60 text-[var(--brand-primary)]" strokeWidth={1.5} />
        <span className="text-xs font-medium line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#FAF2F3] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={{
          objectPosition,
          transform: scale !== 1 ? `scale(${scale})` : undefined,
          filter: imageFilter,
        }}
        className={`w-full h-full object-cover transition-transform duration-300 ${imgClassName}`}
      />
    </div>
  );
};
