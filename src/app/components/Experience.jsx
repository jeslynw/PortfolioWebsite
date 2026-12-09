import { Chip, PhoneClamp, Reveal, SectionHead } from "./ui";

export default function Experience({ items = [] }) {
  return (
    <section id="experience" className="scroll-mt-14 pt-[42px] max-[600px]:pt-5">
      <SectionHead title="Experience" note="Where I've worked and what I've built." />

      <div className="grid gap-8">
        {items.map((exp, i) => (
          <Reveal key={exp.company + exp.role} delay={0.08 + i * 0.06}>
            <div className="grid grid-cols-[140px_auto_1fr] gap-x-5 max-[700px]:grid-cols-[auto_1fr] max-[700px]:gap-x-4">
              {/* Left margin — date, location */}
              <div className="pt-[13px] text-right max-[700px]:hidden">
                <p className="whitespace-nowrap text-[0.75rem] leading-[1.5] text-faint">{exp.when}</p>
                {exp.current && (
                  <div className="mt-1.5 flex justify-end">
                    <Chip tone="sakura">Current</Chip>
                  </div>
                )}
              </div>

              {/* Metro rail + station */}
              <div className="relative flex flex-col items-center">
                <span
                  className={`relative z-10 mt-[13px] h-[18px] w-[18px] max-[700px]:mt-[2px] rounded-full border-[3px] ${
                    exp.current
                      ? "border-sakura bg-page shadow-[0_0_0_3px_rgba(var(--sakura-rgb,219,112,147),0.2)]"
                      : "border-sage bg-page"
                  }`}
                  aria-hidden="true"
                />
                <div className="w-[3px] flex-1 rounded-full bg-gradient-to-b from-sage-200 to-sage-100" aria-hidden="true" />
              </div>

              {/* Right content */}
              <div className="min-w-0 pb-2">
                {/* Mobile-only meta */}
                <div className="mb-2 hidden min-h-[22px] items-center gap-2 whitespace-nowrap text-[0.75rem] text-faint max-[700px]:flex">
                  <span>{exp.when}</span>
                  {exp.current && <Chip tone="sakura">Current</Chip>}
                </div>

                <div className="flex items-center gap-3">
                  {exp.logo && (
                    /* Some wordmarks are white, so the tile colour is editable per job */
                    <span
                      className={`grid h-[34px] shrink-0 place-items-center rounded-[7px] px-2.5 ${exp.logoBackground ? "" : "border border-line bg-white"}`}
                      style={exp.logoBackground ? { background: exp.logoBackground } : undefined}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={exp.logo} alt={`${exp.company} logo`} className="h-[20px] w-auto" />
                    </span>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-hand text-[1.0625rem] font-semibold leading-[1.25] text-ink">{exp.role}</h3>
                    <p className="m-0 mt-0.5 text-[0.8125rem] leading-[1.3] text-faint">
                      {[exp.company, exp.location].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </div>

                <PhoneClamp collapsed="max-[600px]:max-h-[9rem]" fade="from-page" more="Show details">
                  {exp.bullets?.length > 0 && (
                    <ul className="m-0 mt-4 flex max-w-[75ch] list-disc flex-col gap-2.5 pl-5 text-[0.9375rem] leading-[1.65] text-muted marker:text-sage-ink">
                      {exp.bullets.map((b, j) => (
                        <li key={j}>{b.text || b.lead}</li>
                      ))}
                    </ul>
                  )}

                  {exp.skills.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line-soft pt-3.5">
                      {exp.skills.map((s) => (
                        <Chip key={s} tone="grey">
                          {s}
                        </Chip>
                      ))}
                    </div>
                  )}
                </PhoneClamp>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
