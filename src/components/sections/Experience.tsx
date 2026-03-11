import ScrollReveal from "@/components/ui/ScrollReveal";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-bg-secondary/50" />
      <div className="relative max-w-5xl mx-auto">
        <ScrollReveal variant="blur">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text whitespace-nowrap">
              Experience
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent shimmer-line" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100} variant="flip">
          <div className="gradient-card p-8 md:p-10 rounded-2xl spotlight-card">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400/60 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
                  </span>
                  <span className="text-xs font-semibold text-green-400 uppercase tracking-wider">
                    Current Position
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-text mb-1.5">
                  {experience.role}
                </h3>
                <p className="text-primary font-semibold text-lg">
                  {experience.company}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-bg-glass rounded-xl border border-border">
                  <svg className="w-4 h-4 text-text-lighter" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm text-text-light font-medium">{experience.period}</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-bg-glass rounded-xl border border-border">
                  <svg className="w-4 h-4 text-text-lighter" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm text-text-light font-medium">{experience.location}</span>
                </div>
              </div>
            </div>

            {/* Company profile */}
            <ScrollReveal delay={150} variant="scale">
              <div className="mb-8 p-5 rounded-xl bg-bg-glass/50 border border-border/50">
                <p className="text-sm text-text-light leading-relaxed">
                  Inforios is an enterprise software company with 12+ years of expertise, specializing in AI-driven SaaS platforms,
                  blockchain solutions, and legacy system modernization. Serving industries including retail, healthcare, automotive,
                  and finance with offices in <span className="text-text-secondary font-medium">Singapore, Chennai &amp; Thanjavur</span>.
                </p>
                <div className="flex flex-wrap gap-2 mt-4 stagger-children">
                  {["AI/ML Integration", "Custom SaaS", "Blockchain", "Enterprise Software"].map((tag) => (
                    <span key={tag} className="text-[10px] font-mono text-primary/70 bg-primary/5 px-2.5 py-1 rounded-md border border-primary/10 hover:scale-105 transition-transform duration-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <div className="section-divider mb-8" />

            {/* Achievements */}
            <div className="space-y-1">
              {experience.achievements.map((item, i) => (
                <ScrollReveal key={i} delay={200 + i * 80} variant={i % 2 === 0 ? "left" : "right"}>
                  <div className="group flex items-start gap-4 p-4 -mx-2 rounded-xl hover:bg-bg-glass/50 transition-all duration-300 ripple-on-hover">
                    <div className="mt-2.5 shrink-0">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full group-hover:shadow-[0_0_8px_rgba(245,158,11,0.5)] group-hover:scale-150 transition-all duration-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-text-secondary leading-relaxed text-[15px] group-hover:text-text transition-colors duration-300">
                        {item.text}
                      </p>
                    </div>
                    {item.metric && (
                      <span className="shrink-0 text-[11px] font-mono font-semibold text-primary bg-primary/5 px-3.5 py-1.5 rounded-full hidden md:inline-block border border-primary/10 group-hover:bg-primary/10 group-hover:border-primary/25 group-hover:scale-105 transition-all duration-300">
                        {item.metric}
                      </span>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
