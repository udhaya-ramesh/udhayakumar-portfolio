import type { ReactNode } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { skillCategories } from "@/data/portfolio";

const icons: Record<string, ReactNode> = {
  Languages: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  Frameworks: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
    </svg>
  ),
  Databases: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
    </svg>
  ),
  "DevOps & Tools": (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
    </svg>
  ),
  Concepts: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
};

const variants = ["scale", "rotate", "flip", "blur", "scale"] as const;

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      <div className="relative max-w-5xl mx-auto">
        <ScrollReveal variant="blur">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text whitespace-nowrap">
              Technical Skills
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent shimmer-line" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, i) => (
            <ScrollReveal
              key={category.title}
              delay={i * 120}
              variant={variants[i]}
              className={category.title === "Concepts" ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <div className="glass-card rounded-2xl p-6 h-full group lift-shadow spotlight-card">
                <div className="flex items-center gap-3 mb-7">
                  <div className="p-2.5 rounded-xl bg-primary/5 text-primary group-hover:bg-primary/15 group-hover:shadow-[0_0_12px_rgba(245,158,11,0.1)] transition-all duration-300 icon-hover-pop">
                    {icons[category.title]}
                  </div>
                  <h3 className="text-text font-bold text-base underline-draw">
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-5">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="group/skill">
                      <div className="flex justify-between items-center mb-2.5">
                        <span className="text-sm text-text-secondary font-medium group-hover/skill:text-text transition-colors duration-300">
                          {skill.name}
                        </span>
                        <span className="text-[11px] font-mono font-semibold text-primary/70 group-hover/skill:text-primary transition-colors duration-300">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-bg-glass rounded-full overflow-hidden border border-border/30">
                        <div
                          className="skill-bar h-full rounded-full bg-gradient-to-r from-primary/70 via-primary to-primary-light"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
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
