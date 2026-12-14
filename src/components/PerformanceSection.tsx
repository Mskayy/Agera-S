import { PERFORMANCE_SPECS } from '../data/ageraData';

export function PerformanceSection() {
  return (
    <section
      id="performance"
      aria-label="Performance Specifications"
      className="relative z-20 min-h-dvh flex items-center py-24 px-6 sm:px-10 lg:px-16 text-white pointer-events-none"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 md:grid-cols-12 items-center">
        {/* Left column: Verified performance specification grid */}
        <div
          data-reveal-group
          className="md:col-span-7 lg:col-span-6 pointer-events-auto pb-48 md:pb-0"
        >
          <p
            data-reveal="decoration"
            className="text-[11px] font-medium tracking-[0.28em] uppercase text-neutral-400 mb-4"
          >
            MECHANICAL BENCHMARK
          </p>

          <h2
            data-reveal="lead"
            className="font-display-optical text-3xl sm:text-4xl lg:text-[2.75rem] uppercase text-white"
          >
            ENGINEERED TO PERFORM.
          </h2>

          <p
            data-reveal="support"
            className="font-body-optical mt-5 max-w-lg text-base sm:text-lg text-neutral-300"
          >
            A remarkable combination of engineering, power and precision.
          </p>

          <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 border-t border-white/15">
            {PERFORMANCE_SPECS.map((spec) => (
              <div
                key={spec.id}
                data-reveal="support"
                className="py-5 pr-5 border-b border-white/15 flex flex-col justify-between"
              >
                <dt className="text-[11px] font-medium tracking-[0.24em] uppercase text-neutral-400">
                  {spec.label}
                </dt>
                <dd className="mt-2 flex items-baseline gap-2">
                  <span className="font-display-optical text-2xl sm:text-3xl text-white tabular-nums">
                    {spec.value}
                  </span>
                  <span className="text-xs font-medium tracking-[0.18em] uppercase text-neutral-400">
                    {spec.unit}
                  </span>
                </dd>
                <dd className="mt-1.5 text-xs text-neutral-400 font-body-optical">
                  {spec.note}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right half open for side / rear three-quarter 3D showcase */}
        <div className="hidden md:block md:col-span-5 lg:col-span-6" aria-hidden="true" />
      </div>
    </section>
  );
}
