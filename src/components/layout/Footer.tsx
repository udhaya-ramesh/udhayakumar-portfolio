import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="relative py-12 px-6">
      <div className="section-divider mb-12" />
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#" className="group flex items-center gap-1 flex-shrink-0">
            <span className="text-lg font-bold text-text tracking-tight whitespace-nowrap">
              {personalInfo.name}
            </span>
          </a>

          {/* Nav links */}
          <nav className="flex flex-wrap md:flex-nowrap justify-center gap-x-4 gap-y-2">
            {[
              { label: "About", href: "#about" },
              { label: "Experience", href: "#experience" },
              { label: "Skills", href: "#skills" },
              { label: "Projects", href: "#projects" },
              { label: "Case Study", href: "#case-study" },
              { label: "Education", href: "#education" },
              { label: "Certificates", href: "#certificates" },
              { label: "Contact", href: "#contact" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[10px] text-text-lighter hover:text-primary transition-colors uppercase tracking-[0.12em] font-medium whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 text-text-lighter hover:text-primary hover:bg-primary/5 rounded-xl transition-all duration-300 border border-transparent hover:border-primary/15"
              aria-label="Email"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-text-lighter hover:text-primary hover:bg-primary/5 rounded-xl transition-all duration-300 border border-transparent hover:border-primary/15"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border/50 text-center">
          <p className="text-[11px] text-text-lighter/60 tracking-wide">
            Designed &amp; Built by{" "}
            <span className="text-text-lighter">{personalInfo.name}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
