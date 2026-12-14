import { EXTERIOR_FEATURES } from '../data/ageraData';

export function DesignSection() {
  return (
    <section
      id="design"
      aria-label="Design and Exterior"
      className="relative z-20 min-h-dvh flex items-center py-24 px-6 sm:px-10 lg:px-16 text-neutral-950 pointer-events-none"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 md:grid-cols-12 items-center">
        {/* Left stage reserved for the 3D Agera S sweeping across */}
        <div className="hidden md:block md:col-span-6 lg:col-span-7" aria-hidden="true" />

        {/* Right column: Exterior design narrative */}
        <div
          data-reveal-group
          className="md:col-span-6 lg:col-span-5 pointer-events-auto pt-44 md:pt-0"
        >
          <p
            data-reveal="decoration"
            className="text-[11px] font-medium tracking-[0.28em] uppercase opacity-65 mb-4"
          >
            EXTERIOR ARCHITECTURE
          </p>

          <h2
            data-reveal="lead"
            className="font-display-optical text-3xl sm:text-4xl lg:text-[2.75rem] uppercase"
          >
            FORM MEETS FUNCTION.
          </h2>

          <p
            data-reveal="support"
            className="font-body-optical mt-5 max-w-md text-base sm:text-lg opacity-80"
          >
            Every curve, surface and aerodynamic detail serves a purpose.
          </p>

          <ul className="mt-10 border-t border-current/15 divide-y divide-current/15">
            {EXTERIOR_FEATURES.map((item) => (
              <li
                key={item.id}
                data-reveal="support"
                className="py-3.5 flex flex-col gap-1"
              >
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase">
                  {item.label}
                </span>
                <span className="text-sm opacity-75 font-body-optical">
                  {item.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
