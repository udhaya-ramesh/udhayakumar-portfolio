import { useEffect, useState } from "react";
import { personalInfo, roles, stats } from "@/data/portfolio";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        }, 80);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 40);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg" />
      <div className="ambient-orb w-[500px] h-[500px] bg-primary/8 top-0 -left-64 animate-morph" />
      <div className="ambient-orb w-[400px] h-[400px] bg-primary/5 bottom-0 -right-48 animate-morph animate-delay-400" />

      {/* Floating particles with parallax */}
      <div className="absolute top-[15%] right-[20%] w-1.5 h-1.5 bg-primary/30 rounded-full parallax-float" />
      <div className="absolute top-[35%] left-[12%] w-1 h-1 bg-primary/20 rounded-full animate-float animate-delay-200" />
      <div className="absolute bottom-[25%] right-[30%] w-2 h-2 bg-primary/15 rounded-full parallax-float animate-delay-300" />
      <div className="absolute top-[60%] left-[25%] w-1.5 h-1.5 bg-primary/10 rounded-full animate-float-reverse animate-delay-500" />
      <div className="absolute top-[20%] left-[60%] w-1 h-1 bg-primary/25 rounded-full parallax-float animate-delay-100" />

      <div className="relative max-w-5xl mx-auto text-center z-10">
        {/* Available badge */}
        <div className={`transition-all duration-1000 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <div className="inline-flex items-center gap-3 px-6 py-2.5 mb-10 rounded-full bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20 backdrop-blur-xl breathe-glow">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400/70 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
            </span>
            <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-text-secondary">
              Available for opportunities
            </span>
            <svg className="w-3.5 h-3.5 text-primary/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </div>
        </div>

        {/* Role typewriter */}
        <div className={`mb-10 transition-all duration-1000 delay-400 ${mounted ? "opacity-100 translate-y-0 rotate-0" : "opacity-0 translate-y-12 rotate-1"}`}>
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-bg-secondary/60 border border-border/60 rounded-2xl backdrop-blur-xl shimmer-line">
            <span className="text-primary font-mono text-lg font-bold">&#x276F;</span>
            <span className="font-mono text-lg md:text-xl font-semibold text-text-secondary">
              {displayText}
            </span>
            <span className="w-0.5 h-6 bg-primary rounded-full" style={{ animation: "typing-blink 1s step-end infinite" }} />
          </div>
        </div>

        {/* Description */}
        <p className={`text-lg md:text-xl text-text-light max-w-2xl mx-auto mb-14 leading-relaxed transition-all duration-1000 delay-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          {personalInfo.summary}
        </p>

        {/* CTA buttons */}
        <div className={`flex flex-wrap justify-center gap-4 mb-20 transition-all duration-1000 delay-600 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <a
            href="#contact"
            className="btn-elastic group relative px-8 py-4 bg-primary text-bg font-bold rounded-xl overflow-hidden hover:shadow-[0_0_40px_rgba(245,158,11,0.35)]"
          >
            <span className="relative z-10 flex items-center gap-2.5">
              Get In Touch
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
          <a
            href="#projects"
            className="btn-elastic group px-8 py-4 border border-border text-text font-semibold rounded-xl hover:border-primary/40 hover:bg-primary/5 backdrop-blur-sm"
          >
            <span className="flex items-center gap-2.5">
              View Projects
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </span>
          </a>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto transition-all duration-1000 delay-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="tilt-card glass-card rounded-2xl p-5 text-center group"
              style={{ transitionDelay: `${700 + i * 80}ms` }}
            >
              <p className="text-2xl md:text-3xl font-extrabold gradient-text mb-1">
                {stat.value}
              </p>
              <p className="text-[10px] text-text-lighter font-semibold uppercase tracking-[0.15em]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className={`mt-20 transition-all duration-1000 delay-[900ms] ${mounted ? "opacity-100" : "opacity-0"}`}>
          <a href="#about" className="inline-flex flex-col items-center gap-2 text-text-lighter hover:text-primary transition-colors group">
            <span className="text-[10px] tracking-[0.3em] uppercase font-medium">Scroll</span>
            <div className="w-5 h-9 border border-border/60 rounded-full flex justify-center group-hover:border-primary/40 transition-colors">
              <div className="w-0.5 h-2 bg-primary/60 rounded-full mt-2 animate-bounce" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
