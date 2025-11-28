// src/components/ThankYouSection.jsx

const ThankYouSection = () => {
    return (
      <section
        id="thank-you"
        className="py-20 md:py-24 bg-gradient-to-b from-white via-[#EEF2FF] to-[#FFF7E0]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          
          {/* Badge kecil */}
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#2563EB] text-center mb-6">
            NATURA NUSA
          </p>
  
          {/* Card utama */}
          <div className="rounded-3xl bg-white shadow-[0_22px_60px_rgba(15,23,42,0.09)] border border-slate-100 px-5 py-6 sm:px-8 sm:py-8">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
              
              {/* Kiri: Logo Eduna */}
              <div className="flex flex-col items-center md:items-start gap-3">
                <div className="inline-flex h-20 w-20 md:h-24 md:w-24 items-center justify-center rounded-3xl  to-[#FFBA08] shadow-lg overflow-hidden">
                  <img
                    src="/letter eduna-22.svg"  // pastikan nama file sesuai public
                    alt="Eduna Logo"
                    className="w-14 md:w-16 object-contain"
                  />
                </div>
  
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  Thanks for scrolling this far
                </p>
              </div>
  
              {/* Kanan: teks + button */}
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
                  Thank you for exploring{" "}
                  <span className="bg-gradient-to-r from-[#246AFE] via-[#9747FF] to-[#FFBA08] bg-clip-text text-transparent">
                    Eduna
                  </span>
                  .
                </h2>
  
                <p className="text-sm md:text-[15px] text-slate-600 mb-5 max-w-xl md:max-w-none">
                  This case study reflects my role as a Hustler combining research,
                  strategy, and a touch of UI/frontend collaboration to bring Eduna to life.
                </p>
  
                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:items-center">
                  <button
                    type="button"
                    className="inline-flex justify-center items-center rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-300/50 hover:bg-[#1D4ED8] transition"
                  >
                    View Projects (Coming Soon)
                  </button>
  
                  <button
                    type="button"
                    onClick={() =>
                      window.open(
                        "https://www.linkedin.com/in/ayu-aisyah-syahra",
                        "_blank"
                      )
                    }
                    className="inline-flex justify-center items-center rounded-full border border-slate-300 px-6 py-2.5 text-sm font-semibold text-slate-700 bg-white hover:border-[#2563EB] hover:text-[#2563EB] transition"
                  >
                    Let&apos;s connect on LinkedIn
                  </button>
                </div>
  
                {/* Note kecil */}
                <p className="mt-4 text-[11px] text-slate-400">
                  Curious to discuss the process deeper? I'm always open to chat!
                </p>
              </div>
  
            </div>
          </div>
        </div>
      </section>
    )
  }
  
  export default ThankYouSection