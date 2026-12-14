import { scrollToTarget } from '../lib/smoothScroll';

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="AGERA S Hero"
      className="relative z-20 min-h-dvh flex flex-col justify-between pt-24 pb-8 px-6 sm:px-10 lg:px-16 text-neutral-950 pointer-events-none"
    >
      <div className="my-auto mx-auto w-full max-w-7xl grid grid-cols-1 md:grid-cols-12 items-center">
        {/* Left column: Editorial typography */}
        <div
          data-reveal-group
          className="md:col-span-6 lg:col-span-5 pointer-events-auto pb-52 md:pb-0"
        >
          <p
            data-reveal="decoration"
            className="text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-neutral-600 mb-4"
          >
            THE ART OF PERFORMANCE
          </p>

          <h1
            data-reveal="lead"
            className="font-display-optical text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] tracking-[0.04em] uppercase text-neutral-950"
          >
            AGERA S
          </h1>

          <p
            data-reveal="support"
            className="font-body-optical mt-5 max-w-md text-base sm:text-lg text-neutral-700"
          >
            An expression of engineering, precision and extraordinary
            performance.
          </p>
        </div>

        {/* Right half intentionally open for the 3D Koenigsegg Agera S */}
        <div className="hidden md:block md:col-span-6 lg:col-span-7" aria-hidden="true" />
      </div>

      {/* Subtle bottom scroll indicator */}
      <div className="mx-auto flex justify-center pointer-events-auto">
        <button
          type="button"
          onClick={() => scrollToTarget('#design')}
          aria-label="Scroll to Design section"
          className="tactile-press group inline-flex flex-col items-center gap-2 py-2 px-4 rounded-full text-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 cursor-pointer"
        >
          <span className="text-[10px] font-medium tracking-[0.28em] uppercase">
            SCROLL
          </span>
          <span
            aria-hidden="true"
            className="scroll-cue-line block w-px h-7 bg-neutral-900/60"
          />
        </button>
      </div>
    </section>
  );
}
