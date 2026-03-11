import ScrollReveal from "@/components/ui/ScrollReveal";
import { projects } from "@/data/portfolio";

const projectIcons = [
  <svg key="0" className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>,
  <svg key="1" className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>,
  <svg key="2" className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
  </svg>,
  <svg key="3" className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
  </svg>,
  <svg key="4" className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>,
];

const variants = ["flip", "rotate", "scale", "blur", "flip"] as const;

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-bg-secondary/50" />
      <div className="relative max-w-5xl mx-auto">
        <ScrollReveal variant="blur">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text whitespace-nowrap">
              Key Projects
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent shimmer-line" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ScrollReveal key={project.title} delay={i * 150} variant={variants[i]}>
              <div className="gradient-card rounded-2xl p-8 h-full group tilt-card spotlight-card">
                {/* Icon */}
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-primary/5 text-primary group-hover:bg-primary/15 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.12)] transition-all duration-300 icon-hover-pop">
                    {projectIcons[i]}
                  </div>
                  <span className="font-mono text-[10px] text-text-lighter/50 uppercase tracking-widest">
                    Project 0{i + 1}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-text mb-3 group-hover:text-primary transition-colors duration-300 underline-draw">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-text-light mb-7 leading-relaxed">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="grid grid-cols-3 gap-3 mb-7 stagger-children">
                  {project.highlights.map((h) => (
                    <div
                      key={h.label}
                      className="text-center p-3.5 rounded-xl bg-bg-glass border border-border/50 group-hover:border-primary/10 hover:scale-105 transition-all duration-300"
                    >
                      <p className="text-sm font-bold gradient-text">{h.value}</p>
                      <p className="text-[9px] text-text-lighter uppercase tracking-[0.15em] mt-1 font-semibold">
                        {h.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 stagger-children">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono text-text-lighter bg-bg-glass px-3 py-1.5 rounded-lg border border-border/50 hover:text-primary hover:border-primary/20 hover:scale-105 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
