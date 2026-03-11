import ScrollReveal from "@/components/ui/ScrollReveal";
import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="relative py-32 px-6">
      <div className="absolute inset-0 dot-pattern opacity-15" />
      <div className="relative max-w-5xl mx-auto">
        <ScrollReveal variant="blur">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text whitespace-nowrap">
              Education
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent shimmer-line" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100} variant="flip">
          <div className="gradient-card rounded-2xl p-8 md:p-10 tilt-card spotlight-card">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5 mb-8">
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-primary/5 text-primary shrink-0 icon-hover-pop">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text mb-1.5">
                    {education.degree}
                  </h3>
                  <p className="text-primary font-semibold">
                    {education.institution}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2.5 bg-bg-glass rounded-xl border border-border shrink-0">
                <svg className="w-4 h-4 text-text-lighter" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm text-text-light font-medium">{education.period}</span>
              </div>
            </div>

            <div className="section-divider my-7" />

            <p className="text-xs text-text-lighter uppercase tracking-[0.15em] font-semibold mb-5">Focus Areas</p>
            <div className="flex flex-wrap gap-3 stagger-children">
              {education.focusAreas.map((focus) => (
                <span
                  key={focus}
                  className="px-4 py-2.5 text-sm text-text-secondary bg-bg-glass rounded-xl border border-border hover:border-primary/25 hover:text-primary hover:bg-primary/5 hover:scale-105 transition-all duration-300 cursor-default btn-elastic"
                >
                  {focus}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
