const TIMELINE_STEPS = [
    {
      month: "August 2025",
      title: "Research & Analysis",
      desc: "Led surveys and interviews to understand user behaviour and learning needs.",
    },
    {
      month: "September 2025",
      title: "Web Design & Prototyping",
      desc: "Turned research insights into wireframes and high-fidelity prototypes.",
    },
    {
      month: "October 2025",
      title: "Core System Development",
      desc: "Aligned core features and scope, and coordinated early development.",
    },
    {
      month: "November 2025",
      title: "Backend & Integration",
      desc: "Supported API, data, and system integration decisions with the devs.",
    },
    {
      month: "December 2025",
      title: "Testing & Launch Prep",
      desc: "Drove usability testing and fine-tuning before the final launch.",
    },
  ];
  
  function MonthPill({ label }) {
    return (
      <div className="inline-flex items-center rounded-full bg-gradient-to-r from-[#246AFE] via-[#9747FF] to-[#FFBA08] px-3 py-0.5 text-[10px] font-semibold text-white shadow-md">
        {label}
      </div>
    );
  }
  
  function TimelineCard({ month, title, desc }) {
    return (
      <div className="rounded-2xl bg-white shadow-[0_18px_40px_rgba(15,23,42,0.08)] border border-slate-100 px-5 py-4 text-left">
        {/* bulan di atas judul */}
        <div className="mb-2">
          <MonthPill label={month} />
        </div>
        <h4 className="text-sm font-semibold text-slate-900 mb-1.5">
          {title}
        </h4>
        <p className="text-[13px] text-slate-600 leading-relaxed">
          {desc}
        </p>
      </div>
    );
  }
  
  const SiteMapUserFlow = () => {
    return (
      <div className="space-y-8">
        {/* HEADER */}
        <div className="text-center">
          <h2 className="text-xs font-semibold tracking-[0.22em] text-[#1d4ed8] uppercase mb-2">
            Timeline Roadmap
          </h2>
          <h3 className="text-2xl md:text-3xl font-semibold text-slate-900">
            How I helped drive{" "}
            <span className="bg-gradient-to-r from-[#246AFE] via-[#9747FF] to-[#FFBA08] bg-clip-text text-transparent">
              Eduna
            </span>{" "}
            from research to launch.
          </h3>
          <p className="mt-3 text-sm text-slate-600 max-w-2xl mx-auto">
            A high-level view of how I led research, coordination, and execution
            as the Hustler throughout the project.
          </p>
        </div>
  
        {/* VERTICAL TIMELINE */}
        <div className="relative max-w-4xl mx-auto pt-8 pb-4">
          {/* Central line (desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2">
            <div className="w-[3px] h-full bg-gradient-to-b from-[#246AFE] via-[#9747FF] to-[#FFBA08] rounded-full" />
          </div>
  
          <div className="space-y-10 md:space-y-14">
            {TIMELINE_STEPS.map((step, index) => {
              const isLeft = index % 2 === 0;
  
              return (
                <div key={step.month} className="relative">
                  <div className="md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8 items-center">
                    {/* LEFT CARD (desktop when isLeft) */}
                    {isLeft && (
                      <div className="md:col-start-1 mb-4 md:mb-0">
                        <TimelineCard
                          month={step.month}
                          title={step.title}
                          desc={step.desc}
                        />
                      </div>
                    )}
  
                    {/* CENTER DOT (desktop) */}
                    <div className="hidden md:flex md:col-start-2 flex-col items-center">
                      <div className="h-4 w-4 rounded-full bg-white ring-4 ring-[#246AFE]/70 shadow-md" />
                    </div>
  
                    {/* RIGHT CARD (desktop when !isLeft) */}
                    {!isLeft && (
                      <div className="md:col-start-3 mb-4 md:mb-0">
                        <TimelineCard
                          month={step.month}
                          title={step.title}
                          desc={step.desc}
                        />
                      </div>
                    )}
  
                    {/* Mobile: full width card */}
                    <div className="md:hidden">
                      <TimelineCard
                        month={step.month}
                        title={step.title}
                        desc={step.desc}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };
  
  export default SiteMapUserFlow;