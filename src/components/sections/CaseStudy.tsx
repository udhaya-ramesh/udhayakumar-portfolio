import ScrollReveal from "@/components/ui/ScrollReveal";
import { caseStudy } from "@/data/portfolio";

const phaseIcons = [
  // Lightbulb - Inspiration
  <svg key="0" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>,
  // Search - Research
  <svg key="1" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>,
  // Puzzle - Architecture
  <svg key="2" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
  </svg>,
  // Code - Prototyping
  <svg key="3" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>,
  // Refresh - Iteration
  <svg key="4" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>,
  // Rocket - Final
  <svg key="5" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
  </svg>,
];

const variants = ["up", "right", "left", "right", "left", "up"] as const;

export default function CaseStudy() {
  return (
    <section id="case-study" className="relative py-32 px-6">
      <div className="relative max-w-5xl mx-auto">
        {/* Section Header */}
        <ScrollReveal variant="blur">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-text whitespace-nowrap">
              Case Study
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent shimmer-line" />
          </div>
        </ScrollReveal>

        {/* Project Title & Overview */}
        <ScrollReveal variant="up" delay={100}>
          <div className="glass-card rounded-2xl p-8 mb-12">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-text mb-1">
                  {caseStudy.title}
                </h3>
                <p className="text-sm font-mono text-primary">{caseStudy.subtitle}</p>
              </div>
            </div>
            <p className="text-text-light leading-relaxed">{caseStudy.overview}</p>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[23px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

          {caseStudy.phases.map((phase, i) => {
            const isLeft = i % 2 === 0;

            return (
              <ScrollReveal key={phase.label} delay={i * 120} variant={variants[i]}>
                <div className={`relative flex items-start gap-6 mb-12 md:mb-16 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}>
                  {/* Timeline dot */}
                  <div className="absolute left-[16px] md:left-1/2 md:-translate-x-1/2 z-10 flex-shrink-0">
                    <div className="w-[15px] h-[15px] rounded-full border-2 border-primary bg-bg shadow-[0_0_10px_rgba(245,158,11,0.3)]" />
                  </div>

                  {/* Spacer for mobile */}
                  <div className="w-[50px] flex-shrink-0 md:hidden" />

                  {/* Content card */}
                  <div className={`flex-1 md:w-[calc(50%-40px)] ${
                    isLeft ? "md:pr-12" : "md:pl-12"
                  } ${!isLeft ? "md:text-left" : ""}`}>
                    <div className="gradient-card rounded-2xl p-6 md:p-8 group spotlight-card">
                      {/* Phase header */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2.5 rounded-xl bg-gradient-to-br ${phase.color} text-primary group-hover:shadow-[0_0_15px_rgba(245,158,11,0.1)] transition-all duration-300 icon-hover-pop`}>
                          {phaseIcons[i]}
                        </div>
                        <div>
                          <span className="font-mono text-[10px] text-text-lighter/60 uppercase tracking-widest block">
                            Phase {phase.label}
                          </span>
                          <h4 className="text-lg font-bold text-text group-hover:text-primary transition-colors duration-300">
                            {phase.phase}
                          </h4>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-text-light leading-relaxed mb-5">
                        {phase.description}
                      </p>

                      {/* Key details */}
                      <ul className="space-y-2 mb-5">
                        {phase.details.map((detail, j) => (
                          <li key={j} className="flex items-start gap-2.5 text-sm text-text-light/80">
                            <span className="text-primary mt-1.5 flex-shrink-0">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 12 12">
                                <path d="M6 0L7.76 4.24L12 6L7.76 7.76L6 12L4.24 7.76L0 6L4.24 4.24L6 0Z" />
                              </svg>
                            </span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tools & Techniques */}
                      <div className="flex flex-wrap gap-1.5">
                        {phase.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-[10px] font-mono text-text-lighter bg-bg-glass px-2.5 py-1 rounded-md border border-border/50 hover:text-primary hover:border-primary/20 transition-all duration-300"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Empty space for opposite side on desktop */}
                  <div className="hidden md:block md:w-[calc(50%-40px)]" />
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Outcome Section */}
        <ScrollReveal variant="scale" delay={200}>
          <div className="mt-8 glass-card rounded-2xl p-8 md:p-10">
            <h4 className="text-xl font-bold text-text mb-8 flex items-center gap-3">
              <span className="p-2 rounded-lg bg-primary/10 text-primary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </span>
              Outcome & Results
            </h4>

            {/* Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {caseStudy.outcome.metrics.map((metric, i) => (
                <div
                  key={metric.label}
                  className="text-center p-5 rounded-xl bg-bg-glass border border-border/50 hover:border-primary/20 hover:scale-105 transition-all duration-300"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <p className="text-2xl font-bold gradient-text mb-1">{metric.value}</p>
                  <p className="text-[10px] text-text-lighter uppercase tracking-[0.15em] font-semibold">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Lessons */}
            <h5 className="text-sm font-semibold text-text-lighter uppercase tracking-wider mb-4">
              Key Takeaways
            </h5>
            <div className="space-y-3">
              {caseStudy.outcome.lessons.map((lesson, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl bg-bg-glass/50 border border-border/30 hover:border-primary/15 transition-all duration-300"
                >
                  <span className="text-primary font-mono text-xs font-bold mt-0.5 flex-shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm text-text-light leading-relaxed">{lesson}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
