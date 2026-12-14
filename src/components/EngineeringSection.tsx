import { RotateCcw } from 'lucide-react';
import { ENGINEERING_DETAILS } from '../data/ageraData';
import { setDetailCameraTarget } from '../lib/scrollState';

interface EngineeringSectionProps {
  activeDetailId: string | null;
  onSelectDetail: (id: string | null) => void;
}

export function EngineeringSection({
  activeDetailId,
  onSelectDetail,
}: EngineeringSectionProps) {
  const activeDetail =
    ENGINEERING_DETAILS.find((item) => item.id === activeDetailId) ??
    ENGINEERING_DETAILS[0];

  const handleToggle = (id: string) => {
    if (activeDetailId === id) {
      onSelectDetail(null);
      setDetailCameraTarget(null);
      return;
    }
    const found = ENGINEERING_DETAILS.find((item) => item.id === id);
    if (!found) return;
    onSelectDetail(id);
    setDetailCameraTarget(found.cameraOffset);
  };

  const handleReset = () => {
    onSelectDetail(null);
    setDetailCameraTarget(null);
  };

  return (
    <section
      id="engineering"
      aria-label="Engineering and Craftsmanship"
      className="relative z-20 min-h-dvh flex items-center py-24 px-6 sm:px-10 lg:px-16 text-white pointer-events-none"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 md:grid-cols-12 items-center">
        {/* Left half reserved for closer 3D detail camera framing */}
        <div className="hidden md:block md:col-span-6 lg:col-span-6" aria-hidden="true" />

        {/* Right column: Technical inspection controls & readout */}
        <div
          data-reveal-group
          className="md:col-span-6 lg:col-span-6 pointer-events-auto pt-44 md:pt-0"
        >
          <p
            data-reveal="decoration"
            className="text-[11px] font-medium tracking-[0.28em] uppercase text-neutral-400 mb-4"
          >
            CRAFTSMANSHIP &amp; STRUCTURE
          </p>

          <h2
            data-reveal="lead"
            className="font-display-optical text-3xl sm:text-4xl lg:text-[2.75rem] uppercase text-white"
          >
            EVERY DETAIL MATTERS.
          </h2>

          <p
            data-reveal="support"
            className="font-body-optical mt-5 max-w-lg text-base sm:text-lg text-neutral-300"
          >
            Precision engineering meets uncompromising craftsmanship.
          </p>

          {/* Interactive detail selector list */}
          <div
            role="group"
            aria-label="Select vehicle detail to inspect"
            className="mt-8 border-t border-white/15 divide-y divide-white/15"
          >
            {ENGINEERING_DETAILS.map((detail) => {
              const isSelected = activeDetailId === detail.id;
              return (
                <button
                  key={detail.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleToggle(detail.id)}
                  className={`tactile-press w-full py-3.5 px-2 flex items-center justify-between text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isSelected
                      ? 'text-white bg-white/[0.06]'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  <span className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase">
                    {detail.title}
                  </span>
                  <span className="text-[11px] tracking-[0.16em] uppercase text-neutral-400 tabular-nums ml-4 text-right">
                    {isSelected ? 'ACTIVE ANGLE' : detail.metric}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Reserved-height readout prevents layout shift when switching details */}
          <div className="mt-6 min-h-[8.5rem] border-l border-white/25 pl-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-neutral-400">
                  {activeDetail.title} — {activeDetail.metric}
                </span>
                {activeDetailId && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="tactile-press inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-neutral-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white px-2 py-1 rounded cursor-pointer"
                  >
                    <RotateCcw className="size-3" aria-hidden="true" />
                    <span>Reset view</span>
                  </button>
                )}
              </div>
              <p className="mt-2.5 text-sm sm:text-[15px] text-neutral-300 font-body-optical leading-relaxed">
                {activeDetail.description}
              </p>
            </div>
            <p className="mt-3 text-[11px] tracking-[0.18em] uppercase text-neutral-500">
              Select a detail above to focus the studio camera.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
