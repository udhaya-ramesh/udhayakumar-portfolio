import ScrollReveal from "@/components/ui/ScrollReveal";
import { techStack } from "@/data/portfolio";

const highlights = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "High Performance",
    desc: "Sub-100ms response times serving 100K+ concurrent users",
    metric: "< 100ms",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: "System Design",
    desc: "Architecting scalable microservices & distributed systems",
    metric: "Scalable",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    title: "Database Expert",
    desc: "60% faster queries with MongoDB & PostgreSQL optimization",
    metric: "60% faster",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Team Leader",
    desc: "Mentoring developers & driving technical excellence through reviews",
    metric: "Mentor",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="relative max-w-5xl mx-auto">
        <ScrollReveal variant="blur">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text whitespace-nowrap">
              About Me
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent shimmer-line" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-14">
          {/* Left: Bio */}
          <div className="lg:col-span-3 space-y-6">
            <ScrollReveal delay={100} variant="left">
              <p className="text-lg text-text-secondary leading-relaxed">
                I&apos;m a passionate <span className="text-text font-semibold">Full Stack Developer</span> based
                in Thanjavur, Tamil Nadu, specializing in building robust and scalable
                server-side applications with{" "}
                <span className="text-primary font-semibold">Golang</span> and{" "}
                <span className="text-primary font-semibold">Python</span>.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200} variant="left">
              <p className="text-text-light leading-relaxed">
                With 3+ years at Inforios Software Technologies, I&apos;ve
                architected microservices serving 100K+ concurrent users, optimized
                database performance with 60% faster query execution, and led
                monolith-to-microservices migrations reducing infrastructure costs by 30%.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300} variant="left">
              <p className="text-text-light leading-relaxed">
                I hold a Master of Computer Applications (MCA) with strong foundations
                in computer science, algorithms, and data structures. Passionate about
                solving complex technical challenges and continuous learning in
                cloud-native technologies.
              </p>
            </ScrollReveal>

            {/* Terminal-style tech stack */}
            <ScrollReveal delay={400} variant="scale">
              <div className="terminal p-4 mt-6 breathe-glow">
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-border/50">
                  <div className="terminal-dots">
                    <span className="bg-red-500/70" />
                    <span className="bg-yellow-500/70" />
                    <span className="bg-green-500/70" />
                  </div>
                  <span className="text-[11px] text-text-lighter">tech_stack.sh</span>
                </div>
                <div className="flex flex-wrap gap-2 stagger-children">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 text-xs font-mono font-medium text-primary bg-primary/5 border border-primary/10 rounded-lg hover:bg-primary/10 hover:border-primary/25 hover:scale-105 transition-all duration-300 cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Highlight cards */}
          <div className="lg:col-span-2 space-y-3">
            {highlights.map((item, i) => (
              <ScrollReveal key={item.title} delay={150 + i * 100} variant="right">
                <div className="glass-card rounded-xl p-5 group magnetic-hover ripple-on-hover">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-primary/5 text-primary group-hover:bg-primary/15 group-hover:shadow-[0_0_15px_rgba(245,158,11,0.1)] transition-all duration-300 shrink-0 icon-hover-pop">
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="text-text font-semibold text-sm underline-draw">
                          {item.title}
                        </h3>
                        <span className="text-[10px] font-mono text-primary/60 shrink-0">
                          {item.metric}
                        </span>
                      </div>
                      <p className="text-xs text-text-lighter leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
