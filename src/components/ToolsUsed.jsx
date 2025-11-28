// src/components/ToolsUsed.jsx
import LogoLoop from "../component/LogoLoop"
import {
  Atom,
  Wind,
  Sparkles,
  Route,
  CircuitBoard,
  Database,
  Figma,
} from "lucide-react"

// Logos for the animated loop
const techLogos = [
  { node: <Atom size={42} />, title: "React JS" },
  { node: <Wind size={42} />, title: "Tailwind CSS" },
  { node: <Sparkles size={42} />, title: "Lucide Icons" },
  { node: <Route size={42} />, title: "React Router" },
  { node: <CircuitBoard size={42} />, title: "Node.js" },
  { node: <Database size={42} />, title: "MySQL" },
  { node: <Figma size={42} />, title: "Figma" },
]

// Cards + descriptions
const toolCards = [
  {
    name: "React JS",
    icon: <Atom size={32} />,
    desc: "Component-based architecture to build a modular, maintainable UI for Eduna.",
  },
  {
    name: "Tailwind CSS",
    icon: <Wind size={32} />,
    desc: "Utility-first CSS framework for fast, responsive layouts without leaving JSX.",
  },
  {
    name: "React Router",
    icon: <Route size={32} />,
    desc: "Client-side routing for smooth navigation between Eduna pages.",
  },
  {
    name: "Node.js",
    icon: <CircuitBoard size={32} />,
    desc: "JavaScript runtime powering simple APIs and server logic behind the scenes.",
  },
  {
    name: "MySQL",
    icon: <Database size={32} />,
    desc: "Relational database used to structure and store Eduna’s content and data.",
  },
  {
    name: "Figma",
    icon: <Figma size={32} />,
    desc: "Design playground for exploring UI, prototyping flows, and aligning with dev.",
  },
]

export default function ToolsUsed() {
  return (
    <section id="tools" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-edBlue">
          Tools Used
        </h2>
        <p className="text-sm md:text-[15px] text-slate-500 mt-2">
          Tech stack that helped me build{" "}
          <span className="font-semibold">Eduna</span>
        </p>

        {/* Animated LogoLoop */}
        <div className="mt-10 h-[120px] relative overflow-hidden">
          <LogoLoop
            logos={techLogos}
            speed={110}
            direction="left"
            logoHeight={48}
            gap={48}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor="#ffffff"
            ariaLabel="Technology logos"
          />
        </div>

        {/* Cards + descriptions */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 text-left">
          {toolCards.map((tool) => (
            <div
              key={tool.name}
              className="rounded-2xl bg-white shadow-[0_18px_40px_rgba(15,23,42,0.06)] border border-slate-100 px-5 py-5 flex flex-col gap-2"
            >
              <div className="inline-flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-edBlue/5 text-edBlue">
                  {tool.icon}
                </div>
                <span className="text-sm font-semibold text-slate-900">
                  {tool.name}
                </span>
              </div>
              <p className="text-[12px] leading-relaxed text-slate-500 mt-1">
                {tool.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}