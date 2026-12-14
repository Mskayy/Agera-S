import type { CSSProperties } from 'react';
import { scrollToTarget } from '../lib/smoothScroll';

interface NavbarProps {
  isDark: boolean;
}

/**
 * Floating iPhone-inspired liquid glass pill navigation bar.
 * Centered via `inset-x-0 flex justify-center` on `<header>` (zero `transform`
 * or `opacity` on ancestors so `<nav>` samples and blurs the 3D `<Canvas>`
 * and typography passing behind it).
 */
export function Navbar({ isDark }: NavbarProps) {
  const inkColor = isDark ? '#ffffff' : '#0a0a0a';

  const pillStyle: CSSProperties = {
    position: 'relative',
    pointerEvents: 'auto',
    background: isDark
      ? 'linear-gradient(180deg, rgba(35, 35, 40, 0.32) 0%, rgba(16, 16, 20, 0.22) 100%)'
      : 'linear-gradient(180deg, rgba(240, 242, 246, 0.34) 0%, rgba(226, 230, 236, 0.22) 100%)',
    backdropFilter: 'blur(14px) saturate(160%)',
    WebkitBackdropFilter: 'blur(14px) saturate(160%)',
    border: isDark
      ? '1px solid rgba(255, 255, 255, 0.16)'
      : '1px solid rgba(0, 0, 0, 0.12)',
    boxShadow: isDark
      ? '0 12px 32px -4px rgba(0, 0, 0, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.22)'
      : '0 8px 28px -4px rgba(0, 0, 0, 0.08), inset 0 1px 1px rgba(255, 255, 255, 0.85)',
    color: inkColor,
    transition: 'border-color 0.45s ease, box-shadow 0.45s ease, color 0.45s ease',
  };

  return (
    <header
      id="floating-navbar"
      data-theme={isDark ? 'dark' : 'light'}
      className="fixed top-6 inset-x-0 z-50 flex justify-center pointer-events-none"
    >
      <nav
        aria-label="Primary Navigation"
        style={pillStyle}
        className="navbar-glass-pill grid grid-cols-[1fr_auto_1fr] items-center min-w-[340px] sm:min-w-[440px] rounded-full px-8 py-3.5"
      >
        {/* LEFT: HOME */}
        <button
          type="button"
          onClick={() => scrollToTarget('#hero')}
          style={{ color: inkColor }}
          className="nav-link-interactive relative z-10 justify-self-start text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase py-1 px-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current cursor-pointer"
        >
          HOME
        </button>

        {/* CENTER: KOENIGSEGG GHOST LOGO (exact geometric center) */}
        <div className="relative z-10 justify-self-center flex items-center justify-center px-4">
          <img
            src="/images/ghost-logo.png"
            alt="Koenigsegg Ghost"
            draggable={false}
            className="h-6 w-auto object-contain select-none"
            style={{
              filter: isDark ? 'brightness(0) invert(1)' : 'brightness(0)',
              transition: 'filter 0.45s ease',
            }}
          />
        </div>

        {/* RIGHT: CONTACT US */}
        <button
          type="button"
          onClick={() => scrollToTarget('#contact')}
          style={{ color: inkColor }}
          className="nav-link-interactive relative z-10 justify-self-end text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase py-1 px-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current cursor-pointer whitespace-nowrap"
        >
          CONTACT US
        </button>
      </nav>
    </header>
  );
}
