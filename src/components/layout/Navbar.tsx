import { useState, useEffect, useRef } from "react";
import { navLinks, personalInfo } from "@/data/portfolio";

function ContactPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const escHandler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", escHandler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", escHandler);
    };
  }, [open, onClose]);

  const phone = personalInfo.phone.replace(/\s+/g, "");

  const contacts = [
    {
      label: "WhatsApp",
      href: `https://wa.me/${phone.replace("+", "")}`,
      color: "from-green-500 to-emerald-600",
      hoverBorder: "hover:border-green-500/30",
      hoverText: "group-hover:text-green-400",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: personalInfo.linkedin,
      color: "from-blue-500 to-blue-700",
      hoverBorder: "hover:border-blue-500/30",
      hoverText: "group-hover:text-blue-400",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      label: "Gmail",
      href: `mailto:${personalInfo.email}`,
      color: "from-red-500 to-red-600",
      hoverBorder: "hover:border-red-500/30",
      hoverText: "group-hover:text-red-400",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Popup */}
      <div
        className={`fixed inset-0 z-[70] flex items-center justify-center px-4 transition-all duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          ref={ref}
          className={`relative w-full max-w-sm glass-card rounded-2xl p-8 border border-border transition-all duration-500 ${
            open ? "scale-100 translate-y-0" : "scale-90 translate-y-8"
          }`}
          style={{ background: "rgba(15, 15, 24, 0.95)" }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-text-lighter hover:text-text hover:bg-bg-glass transition-all duration-200"
            aria-label="Close"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex p-3 rounded-2xl bg-primary/10 text-primary mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-text mb-1">Let's Connect</h3>
            <p className="text-sm text-text-lighter">Choose your preferred platform</p>
          </div>

          {/* Contact options */}
          <div className="flex flex-col gap-3">
            {contacts.map((contact, i) => (
              <a
                key={contact.label}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-4 p-4 rounded-xl bg-bg-glass border border-border/50 ${contact.hoverBorder} hover:scale-[1.02] transition-all duration-300`}
                style={{ animationDelay: `${i * 80}ms` }}
                onClick={onClose}
              >
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${contact.color} text-white flex-shrink-0`}>
                  {contact.icon}
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-semibold text-text ${contact.hoverText} transition-colors duration-300`}>
                    {contact.label}
                  </p>
                  <p className="text-[11px] text-text-lighter/70 font-mono">
                    {contact.label === "WhatsApp" && personalInfo.phone}
                    {contact.label === "LinkedIn" && "Connect on LinkedIn"}
                    {contact.label === "Gmail" && personalInfo.email}
                  </p>
                </div>
                <svg className={`w-4 h-4 text-text-lighter/40 ${contact.hoverText} transition-all duration-300 group-hover:translate-x-1`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(sections[i]);
          return;
        }
      }
      setActiveSection("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-bg/80 backdrop-blur-2xl border-b border-border py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="text-lg font-bold text-text tracking-tight">
            {personalInfo.name}
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 whitespace-nowrap ${
                    activeSection === link.href.slice(1)
                      ? "text-primary"
                      : "text-text-lighter hover:text-text"
                  }`}
                >
                  {link.label}
                  {activeSection === link.href.slice(1) && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-primary rounded-full" />
                  )}
                </a>
              </li>
            ))}
            <li className="ml-4">
              <button
                onClick={() => setContactOpen(true)}
                className="btn-glow px-5 py-2 text-sm font-semibold text-bg bg-primary rounded-lg hover:bg-primary-light transition-all duration-300 hover:shadow-[0_0_25px_rgba(245,158,11,0.4)] whitespace-nowrap cursor-pointer"
              >
                Hire Me
              </button>
            </li>
          </ul>

          {/* Mobile toggle */}
          <button
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-bg-glass transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5">
              <span className={`block w-6 h-0.5 bg-text-light rounded-full transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-6 h-0.5 bg-text-light rounded-full transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-0.5 bg-text-light rounded-full transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="bg-bg/95 backdrop-blur-2xl border-t border-border px-6 py-6">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`block px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-200 ${
                      activeSection === link.href.slice(1)
                        ? "text-primary bg-primary/5"
                        : "text-text-light hover:text-text hover:bg-bg-glass"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-4">
                <button
                  onClick={() => { setIsOpen(false); setContactOpen(true); }}
                  className="block w-full text-center px-4 py-3 bg-primary text-bg font-semibold rounded-xl hover:bg-primary-light transition-all cursor-pointer"
                >
                  Hire Me
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <ContactPopup open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
