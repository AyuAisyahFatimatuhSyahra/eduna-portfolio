// src/components/Footer.jsx

const Footer = () => {
    const year = new Date().getFullYear();
  
    return (
      // HAPUS mt-16 supaya nggak ada gap putih
      <footer className="bg-[#020617] text-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-6 space-y-10">
          
          {/* TOP GRID */}
          <div className="grid gap-10 md:grid-cols-[1.2fr_1.4fr_1fr] items-start">
            
            {/* LEFT – QUOTE */}
            <div className="space-y-3 text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                A LITTLE NOTE
              </p>
              <p className="text-[13px] leading-relaxed text-slate-300 max-w-xs">
                The future is not{" "}
                Something you wait for. <span className="font-semibold"> It's something you create</span>{" "}
               
              </p>
            </div>
  
            {/* CENTER – LET'S COLLAB */}
            <div className="space-y-6">
              <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight">
                Let&apos;s{" "}
                <span className="font-extrabold text-white">
                  Collab<span className="text-[#FACC15]">.</span>
                </span>
              </h2>
  
              <div className="grid gap-8 sm:grid-cols-3 text-sm">
                {/* WHAT I DO */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    WHAT I DO
                  </p>
                  <ul className="space-y-1 text-[13px] text-slate-300">
                    <li>User Research</li>
                    <li>Journey Mapping</li>
                    <li>Product Thinking</li>
                    <li>Case Study Writing</li>
                    <li>UI/UX & Dev Collaboration</li>
                  </ul>
                </div>
  
                {/* CONNECT */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    CONNECT
                  </p>
                  <ul className="space-y-1 text-[13px] text-slate-300">
                    <li>
                      <a
                        href="https://www.linkedin.com/in/ayu-aisyah-syahra"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[#60A5FA] transition"
                      >
                        LinkedIn
                      </a>
                    </li>
                    <li>
                      <a
                        href="#overview"
                        className="hover:text-[#60A5FA] transition"
                      >
                        Eduna Overview
                      </a>
                    </li>
                  </ul>
                </div>
  
                {/* GET IN TOUCH */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    GET IN TOUCH
                  </p>
                  <a
                    href="mailto:ayuaisyah3737@gmail.com"
                    className="text-[13px] text-slate-200 underline underline-offset-4 
                               decoration-slate-500 hover:decoration-[#FACC15] 
                               hover:text-white transition"
                  >
                    ayuaisyah3737@gmail.com
                  </a>
                </div>
              </div>
            </div>
  
            {/* RIGHT NOTE */}
            <div className="space-y-2 text-right text-[13px] text-slate-400 md:text-sm">
              <p className="font-semibold text-slate-200">Eduna Case Study</p>
              <p className="text-[12px] leading-relaxed">
                Hustler role · research, strategy,  
                and UI/UX & frontend collaboration.
              </p>
            </div>
          </div>
  
          {/* SHAPE SVG + COPYRIGHT + CREDIT DALAM SATU ROW */}
          <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* kiri – element SVG */}
            <img
              src="/yaya.svg"
              alt="footer shapes"
              className="h-16 md:h-20 w-auto"
            />
  
            {/* kanan – teks copyright & credit */}
            <div className="text-[11px] text-slate-500 text-center sm:text-right leading-relaxed">
              <p>© {year} Syahra · Project Infinite Learning.</p>
              <p>
                Designed & coded in 2 hours with matcha 🍵 + Olivia Dean Songs 🎧
              </p>
            </div>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;