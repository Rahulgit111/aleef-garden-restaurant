import React from 'react';

interface AleefLogoProps {
  variant?: 'light' | 'dark' | 'signboard' | 'photo' | 'authentic';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showTagline?: boolean;
}

export const AleefLogo: React.FC<AleefLogoProps> = ({
  variant = 'dark',
  size = 'md',
  className = '',
  showTagline = false,
}) => {
  // If variant is 'photo', render the complete illuminated signboard photograph directly
  if (variant === 'photo') {
    const photoHeights = {
      sm: 'h-9',
      md: 'h-12',
      lg: 'h-16',
      xl: 'h-24 sm:h-28',
    };

    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <img
          src="/assets/aistudio/aleef_neon_signboard_cropped.webp"
          alt="ALEEF Garden Restaurant Original Signboard"
          className={`${photoHeights[size]} w-auto object-contain rounded-xl shadow-lg border border-white/10`}
        />
      </div>
    );
  }

  // Authentic signboard font cutout (cropped directly from restaurant photos)
  const wordmarkHeights = {
    sm: 'h-7 sm:h-8',
    md: 'h-10 sm:h-11',
    lg: 'h-14 sm:h-16',
    xl: 'h-16 sm:h-20 md:h-24',
  };

  const textStyles = {
    sm: {
      garden: 'text-[13px] sm:text-[14px]',
      restaurant: 'text-[11px] sm:text-[12px]',
      gap: 'gap-1.5',
    },
    md: {
      garden: 'text-[18px] sm:text-[20px]',
      restaurant: 'text-[15px] sm:text-[17px]',
      gap: 'gap-2',
    },
    lg: {
      garden: 'text-[24px] sm:text-[28px]',
      restaurant: 'text-[20px] sm:text-[24px]',
      gap: 'gap-3',
    },
    xl: {
      garden: 'text-[28px] sm:text-[38px] md:text-[44px]',
      restaurant: 'text-[24px] sm:text-[32px] md:text-[38px]',
      gap: 'gap-3 sm:gap-4',
    },
  };

  const isSignboard = variant === 'signboard';
  const isNavbar = variant === 'dark';

  // For Navbar on light background:
  // Render with a sleek dark signboard container so the glowing authentic font and green leaf pop
  // exactly as it does on the real restaurant building!
  if (isNavbar) {
    return (
      <div
        className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#14261a] border border-emerald-800/40 shadow-xs hover:border-emerald-600/60 transition-all select-none ${className}`}
        title="ALEEF Garden Restaurant - Authentic Signboard Branding"
      >
        <img
          src="/assets/aistudio/aleef_wordmark_pure.webp"
          alt="Aleef Original Font"
          className="h-7 sm:h-8 w-auto object-contain"
        />
        <div className="flex flex-col justify-center leading-[0.92]">
          <span className="font-extrabold text-[13px] sm:text-[14px] text-[#ff3838] tracking-tight">
            Garden
          </span>
          <span className="font-extrabold text-[11px] sm:text-[12px] text-[#ff3838] tracking-tight">
            Restaurant
          </span>
        </div>
      </div>
    );
  }

  // Signboard / Hero / Footer display (Full Scale Authentic)
  return (
    <div
      className={`inline-flex flex-col items-center justify-center select-none ${className}`}
      title="ALEEF Garden Restaurant"
    >
      <div className={`flex items-center ${textStyles[size].gap}`}>
        {/* Authentic Cursive "Aleef" with Green Leaf 'l' from the attached photo */}
        <img
          src="/assets/aistudio/aleef_wordmark_pure.webp"
          alt="Aleef Signature Cursive Wordmark"
          className={`${wordmarkHeights[size]} w-auto object-contain ${
            isSignboard
              ? 'drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] drop-shadow-[0_0_25px_rgba(34,197,94,0.35)]'
              : ''
          }`}
        />

        {/* Authentic Red "Garden Restaurant" in bold rounded typography */}
        <div className="flex flex-col justify-center leading-[0.92] text-left">
          <span
            className={`font-black text-[#ff2e2e] tracking-tight ${textStyles[size].garden} ${
              isSignboard ? 'drop-shadow-[0_0_12px_rgba(255,46,46,0.65)]' : ''
            }`}
            style={{
              fontFamily: "system-ui, -apple-system, 'Plus Jakarta Sans', sans-serif",
            }}
          >
            Garden
          </span>
          <span
            className={`font-black text-[#ff2e2e] tracking-tight ${textStyles[size].restaurant} ${
              isSignboard ? 'drop-shadow-[0_0_12px_rgba(255,46,46,0.65)]' : ''
            }`}
            style={{
              fontFamily: "system-ui, -apple-system, 'Plus Jakarta Sans', sans-serif",
            }}
          >
            Restaurant
          </span>
        </div>
      </div>

      {/* Optional Tagline */}
      {showTagline && (
        <span
          className={`text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase mt-2 ${
            isSignboard ? 'text-emerald-300' : 'text-[#245C3B]'
          }`}
        >
          Panruti · Est. 2020
        </span>
      )}
    </div>
  );
};
