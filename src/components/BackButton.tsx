import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  /** Fallback route used when browser history inside the app is unavailable (e.g. direct deep link). */
  fallbackTo?: string;
  /** Optional accessible/visible label (defaults to "Back"). */
  label?: string;
  /** Matches light (#F5F8FC) pages or dark full-bleed hero banners. */
  tone?: 'light' | 'dark';
  className?: string;
}

export const BackButton: React.FC<BackButtonProps> = ({
  fallbackTo = '/',
  label = 'Back',
  tone = 'light',
  className = '',
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    const historyState = window.history.state as { idx?: number } | null;
    if (historyState && typeof historyState.idx === 'number' && historyState.idx > 0) {
      navigate(-1);
    } else {
      navigate(fallbackTo);
    }
  };

  const toneClasses =
    tone === 'dark'
      ? 'border-white/25 bg-[#241843]/45 text-white backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:border-[#E8D9A8]/70 hover:bg-[#241843]/72 hover:text-[#E8D9A8] focus-visible:outline-[#E8D9A8]'
      : 'border-[#35245F]/18 bg-white text-[#35245F] shadow-[0_2px_10px_rgba(53,36,95,0.06)] hover:border-[#087EAA]/50 hover:text-[#087EAA] hover:shadow-[0_4px_14px_rgba(8,126,170,0.14)] focus-visible:outline-[#087EAA]';

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label={label === 'Back' ? 'Go back to previous page' : label}
      className={`group inline-flex min-h-[38px] items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold transition-all duration-200 hover:-translate-x-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ${toneClasses} ${className}`}
    >
      <ArrowLeft
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
        aria-hidden="true"
      />
      <span>{label}</span>
    </button>
  );
};
