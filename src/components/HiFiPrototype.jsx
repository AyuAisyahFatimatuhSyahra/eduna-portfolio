import { useEffect, useState } from "react"

const screens = [
  {
    id: "home",
    title: "Home",
    desc: "Landing page that introduces Eduna, the value proposition, and a clear path to start exploring.",
    image: "/Home.svg",
  },
  {
    id: "explore",
    title: "Explore",
    desc: "Browse educational destinations in Batam with cards, filters, and short storytelling snippets.",
    image: "/Explore1.png",
  },
  {
    id: "challenge",
    title: "Challenges",
    desc: "Complete missions and quizzes tied to each destination to make the visit more engaging.",
    image: "/Challenges.png",
  },
  {
    id: "community",
    title: "Community",
    desc: "A space where users can share photos, reflections, and experiences after their visit.",
    image: "/Community.svg",
  },
]

const HiFiPrototype = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  // autoplay pelan: 7 detik sekali
  useEffect(() => {
    if (!autoPlay) return

    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % screens.length)
    }, 7000) // 7s

    return () => clearInterval(id)
  }, [autoPlay])

  const active = screens[activeIndex]

  const handleSelect = (idx) => {
    setActiveIndex(idx)
    setAutoPlay(false) // kalau user pilih manual, stop autoplay
  }

  return (
    <div className="space-y-5">
      <h2 className="text-xs font-semibold tracking-[0.22em] text-[#1d4ed8] uppercase">
        Website Screens
      </h2>

      <h3 className="text-2xl font-semibold text-slate-900">
        How Eduna looks as a live website.
      </h3>

      <div className="grid md:grid-cols-[1.3fr,1fr] gap-8 items-center">
        {/* Screens slider */}
        <div className="relative w-full max-w-xl">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#1d4ed8]/10 via-[#22c55e]/5 to-[#fbbf24]/10 blur-3xl" />

          <div className="relative rounded-3xl border border-slate-200 bg-white shadow-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                <span className="w-2 h-2 rounded-full bg-yellow-300" />
                <span className="w-2 h-2 rounded-full bg-green-400" />
              </div>
              <p className="text-[11px] text-slate-500">
                {activeIndex + 1} / {screens.length} · {active.title}
              </p>
            </div>

            {/* Frame monitor */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 group">
              <img
                key={active.id}
                src={active.image}
                alt={active.title}
                className="
                  w-full max-h-[340px] object-contain
                  transition-transform duration-[1200ms] ease-out
                  group-hover:-translate-y-2
                "
              />
            </div>
          </div>
        </div>

        {/* Text detail */}
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            The hi-fi prototype focuses on the core web experience of Eduna:
            landing on the homepage, exploring destinations, completing
            challenges, and staying connected through the community section.
          </p>

          <div className="rounded-2xl bg-[#F9FAFB] border border-slate-200 p-4 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-1">
              Currently showing
            </p>
            <p className="font-semibold text-slate-900 mb-1">
              {active.title}
            </p>
            <p className="text-[13px] text-slate-600">{active.desc}</p>
          </div>

          {/* Selector buttons */}
          <div className="flex gap-2 flex-wrap">
            {screens.map((screen, idx) => (
              <button
                key={screen.id}
                onClick={() => handleSelect(idx)}
                className={`px-3 py-1.5 rounded-full text-[11px] border ${
                  idx === activeIndex
                    ? "bg-[#1d4ed8] text-white border-[#1d4ed8]"
                    : "bg-white text-slate-600 border-slate-200 hover:border-[#1d4ed8]/60"
                }`}
              >
                {screen.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HiFiPrototype