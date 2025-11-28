const RESEARCH_STEPS = [
    {
      label: "Survey",
      title: "Google Form – 28 respondents",
      desc: "Collected preferences on educational tourism, digital habits, and expectations for interactive experiences.",
      icon: "📊",
    },
    {
      label: "Interview",
      title: "Zoom interviews",
      desc: "Explored motivations, pain points, and perceptions of museums and educational tourism in Batam.",
      icon: "🎤",
    },
    {
      label: "Desk Research",
      title: "Secondary data (articles & journals)",
      desc: "Reviewed trends in educational tourism, Gen Z digital behavior, and best practices in gamified learning.",
      icon: "🔍",
    },
  ];
  
  const FINDINGS = [
    {
      title: "Gen Z prefers blended digital learning",
      desc: "They want a mix of on-site visits and digital experiences that can be accessed anytime, not just during the trip.",
      icon: "💻",
    },
    {
      title: "Gamification & storytelling are key",
      desc: "Challenges, points, and narrative-driven history make learning feel more like a game than a lecture.",
      icon: "🎮",
    },
    {
      title: "TikTok & Instagram drive discovery",
      desc: "Short, vertical, aesthetic content has become the default way to discover new places and experiences.",
      icon: "📱",
    },
    {
      title: "Raja Ali Haji Museum has strong potential",
      desc: "The museum holds rich stories and artifacts, but they need to be repackaged to feel more relevant and engaging for younger audiences.",
      icon: "🏛️",
    },
  ];
  
  const ResearchProcess = () => {
    return (
      <div className="space-y-10">
        {/* 3. Research Process */}
        <section>
          <h2 className="text-xs font-semibold tracking-[0.22em] text-[#1d4ed8] uppercase mb-2">
            Research Process
          </h2>
          <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-3">
            How we validated the problem in the field.
          </h3>
  
          <p className="text-sm text-slate-600 max-w-2xl mb-5">
            To make sure Eduna solves a real problem, we combined quantitative and qualitative
            methods to understand how Gen Z in Batam thinks about educational tourism.
          </p>
  
          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            {RESEARCH_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-8 w-8 rounded-xl bg-[#eff4ff] flex items-center justify-center text-base">
                    <span>{step.icon}</span>
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {step.label}
                  </p>
                </div>
                <p className="font-semibold text-slate-900 mb-1 text-[13px]">
                  {step.title}
                </p>
                <p className="text-[13px] text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
  
          {/* Key stats */}
          <div className="mt-5 flex flex-wrap gap-3 text-[13px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1d4ed8]/15 bg-[#eff4ff] px-3 py-1">
              <span className="text-xs font-semibold text-[#1d4ed8]">61.5%</span>
              <span className="text-slate-600">
                say interactive technology is important in educational tourism.
              </span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-50 px-3 py-1">
              <span className="text-xs font-semibold text-amber-600">80%</span>
              <span className="text-slate-600">
                enjoy unique experiences that combine fun and learning.
              </span>
            </div>
          </div>
        </section>
  
        {/* 4. Research Findings */}
        <section>
          <h2 className="text-xs font-semibold tracking-[0.22em] text-[#1d4ed8] uppercase mb-2">
            Research Findings
          </h2>
          <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-3">
            What we learned from Gen Z in Batam.
          </h3>
  
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            {FINDINGS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-xl bg-[#eff4ff] flex items-center justify-center">
                    <span>{item.icon}</span>
                  </div>
                  <p className="font-semibold text-slate-900 text-[13px]">
                    {item.title}
                  </p>
                </div>
                <p className="text-[13px] text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  };
  
  export default ResearchProcess;