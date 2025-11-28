const features = [
  {
    label: "Explore",
    title: "Explore Destinations",
    desc: "Browse educational destinations in Batam, such as Museum Raja Ali Haji, through easy-to-read cards and visuals.",
    icon: "📍",
  },
  {
    label: "Learn",
    title: "Structured Learning",
    desc: "Mini learning modules that help users understand history and culture in a light and engaging format.",
    icon: "📚",
  },
  {
    label: "Challenges",
    title: "Gamified Challenges",
    desc: "Quizzes and tasks designed to make each museum visit more interactive and rewarding.",
    icon: "🎮",
  },
  {
    label: "Leaderboard",
    title: "Leaderboard & Rewards",
    desc: "Points and rankings to motivate users to complete more challenges and track their progress.",
    icon: "🏆",
  },
  {
    label: "Community",
    title: "Community & Sharing",
    desc: "A social space where users can upload photos, share reflections, and document their experiences.",
    icon: "👥",
  },
  {
    label: "Maps",
    title: "Google Maps Integration",
    desc: "Built-in navigation to help users reach destinations directly from Eduna.",
    icon: "🗺️",
  },
]

const SolutionConcept = () => {
  return (
    <div className="space-y-6">
      {/* SECTION LABEL */}
      <h2 className="text-xs font-semibold tracking-[0.22em] text-[#1d4ed8] uppercase">
        Solution Concept
      </h2>

      {/* TITLE + INTRO */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl md:text-3xl font-semibold text-slate-900">
            Eduna as a gamified educational tourism companion.
          </h3>
          <p className="text-sm text-slate-600 max-w-2xl mt-2">
            Based on our research insights, Eduna is designed as a digital 
            companion that makes visiting places like Museum Raja Ali Haji 
            more interactive, playful, and educational — all through guided 
            content and gamification.
          </p>
        </div>

        {/* MINI TAG */}
        <div className="hidden sm:flex items-center justify-center bg-white shadow-md rounded-2xl px-4 py-2 border border-slate-100">
          <span className="text-sm font-semibold text-[#1d4ed8]">Unique Features</span>
        </div>
      </div>

      {/* FEATURES GRID */}
      <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="group rounded-3xl bg-white shadow-[0_18px_45px_rgba(15,23,42,0.06)] 
                       border border-slate-100 px-5 py-5 flex flex-col gap-3 
                       transition-transform transition-shadow duration-200 
                       hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(15,23,42,0.12)]"
          >
            {/* ICON + LABEL */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr 
                              from-[#2563eb] to-[#60a5fa] flex items-center 
                              justify-center text-white text-lg">
                <span>{feature.icon}</span>
              </div>

              <div className="flex flex-col">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  {feature.label}
                </span>
              </div>
            </div>

            {/* TITLE + DESC */}
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-1">
                {feature.title}
              </h4>
              <p className="text-[13px] leading-relaxed text-slate-600">
                {feature.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SolutionConcept