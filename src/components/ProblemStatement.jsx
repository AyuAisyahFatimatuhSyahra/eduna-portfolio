const PROBLEMS = [
    {
      icon: "🧩",
      title: "Scattered tourism information in Batam",
      desc: "Educational tourism spots are spread across different platforms with no single source of truth, making it hard for Gen Z to discover relevant experiences.",
    },
    {
      icon: "📚",
      title: "No structured platform for cultural learning",
      desc: "Content about local history and culture is often static, text-heavy, and not designed for young audiences who expect more engaging experiences.",
    },
    {
      icon: "🎮",
      title: "Young people need interactive learning",
      desc: "Gen Z is used to short-form, visual, and interactive content — not just reading information boards inside a museum.",
    },
    {
      icon: "🧍‍♀️",
      title: "Tourism is still a passive experience",
      desc: "Visits tend to be: come → look around → go home, with very little challenge, feedback, or interaction that truly involves the visitor.",
    },
  ];
  
  const ProblemStatement = () => {
    return (
      <div className="space-y-4">
        <h2 className="text-xs font-semibold tracking-[0.22em] text-[#1d4ed8] uppercase">
          Problem Statement
        </h2>
  
        <h3 className="text-2xl md:text-3xl font-semibold text-slate-900">
          Why does{" "}
          <span className="bg-gradient-to-r from-[#246AFE] via-[#9747FF] to-[#FFBA08] bg-clip-text text-transparent">
          Eduna
          </span>{" "}
          need to exist?
        </h3>
  
        <p className="text-sm text-slate-600 max-w-2xl">
          Through early research and field exploration in Batam, we identified
          several gaps in how young people discover, learn about, and experience
          local tourism and culture.
        </p>
  
        {/* Problem cards */}
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {PROBLEMS.map((item, idx) => (
            <div
              key={idx}
              className="group rounded-2xl border border-slate-200 bg-white/80 px-4 py-4 text-sm text-slate-700 space-y-2 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#eff4ff] text-base">
                  <span>{item.icon}</span>
                </div>
                <p className="font-semibold text-slate-900 text-[13px]">
                  {item.title}
                </p>
              </div>
  
              <p className="text-[13px] leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default ProblemStatement;