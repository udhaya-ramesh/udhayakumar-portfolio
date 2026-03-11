import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { certificateCategories } from "@/data/portfolio";

export default function Certificates() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [viewingPdf, setViewingPdf] = useState<string | null>(null);

  return (
    <section id="certificates" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-bg-secondary/50" />
      <div className="relative max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text whitespace-nowrap">
              Certificates
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
          </div>
        </ScrollReveal>

        {/* Category tabs */}
        <ScrollReveal delay={100}>
          <div className="flex flex-wrap gap-2 mb-10">
            {certificateCategories.map((cat, i) => (
              <button
                key={cat.category}
                onClick={() => setActiveCategory(i)}
                className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ${
                  activeCategory === i
                    ? "bg-primary text-bg shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                    : "bg-bg-glass border border-border text-text-lighter hover:text-text hover:border-primary/20"
                }`}
              >
                {cat.category}
                <span className={`ml-2 text-xs ${activeCategory === i ? "text-bg/70" : "text-text-lighter/50"}`}>
                  {cat.certificates.length}
                </span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Certificate grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certificateCategories[activeCategory].certificates.map((cert, i) => (
            <ScrollReveal key={cert.title} delay={i * 60}>
              <div className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                {/* PDF preview area */}
                <div className="relative h-40 bg-bg-secondary/80 border-b border-border/50 flex items-center justify-center overflow-hidden">
                  <object
                    data={`${cert.pdf}#page=1&view=FitH`}
                    type="application/pdf"
                    className="w-full h-full pointer-events-none"
                  >
                    <div className="flex flex-col items-center justify-center h-full gap-2">
                      <svg className="w-10 h-10 text-primary/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-[10px] text-text-lighter/50 uppercase tracking-wider">Certificate</span>
                    </div>
                  </object>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-bg/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
                    <a
                      href={cert.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-primary text-bg text-xs font-semibold rounded-lg hover:bg-primary-light transition-all duration-200 flex items-center gap-1.5"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      Open
                    </a>
                    <button
                      onClick={() => setViewingPdf(cert.pdf)}
                      className="px-4 py-2 bg-bg-glass border border-border text-text text-xs font-semibold rounded-lg hover:border-primary/30 transition-all duration-200 flex items-center gap-1.5"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      Preview
                    </button>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="p-2 rounded-lg bg-primary/5 text-primary shrink-0 mt-0.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </div>
                    <h3 className="text-sm font-semibold text-text leading-snug group-hover:text-primary transition-colors duration-300">
                      {cert.title}
                    </h3>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Total count */}
        <ScrollReveal delay={200}>
          <div className="mt-10 text-center">
            <span className="text-xs text-text-lighter/50 uppercase tracking-[0.15em]">
              {certificateCategories.reduce((acc, cat) => acc + cat.certificates.length, 0)} Certificates Earned
            </span>
          </div>
        </ScrollReveal>
      </div>

      {/* PDF Preview Modal */}
      {viewingPdf && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg/80 backdrop-blur-xl"
          onClick={() => setViewingPdf(null)}
        >
          <div
            className="relative w-full max-w-4xl h-[85vh] glass-card rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
              <span className="text-sm font-semibold text-text">Certificate Preview</span>
              <div className="flex items-center gap-3">
                <a
                  href={viewingPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs font-medium text-primary border border-primary/20 rounded-lg hover:bg-primary/5 transition-all"
                >
                  Open in New Tab
                </a>
                <button
                  onClick={() => setViewingPdf(null)}
                  className="p-1.5 text-text-lighter hover:text-text hover:bg-bg-glass rounded-lg transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            {/* PDF embed */}
            <iframe
              src={viewingPdf}
              className="w-full h-[calc(85vh-60px)]"
              title="Certificate PDF"
            />
          </div>
        </div>
      )}
    </section>
  );
}
