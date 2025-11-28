// src/components/HeroLanding.jsx
import SplitText from "../component/SplitText";
import LiquidEther from "../component/LiquidEther";
import CardSwap, { Card } from "../component/CardSwap";
import DecryptedText from "../component/DecryptedText";

const HeroLanding = () => {
  return (
    <section
      className="
        relative overflow-hidden bg-black
        min-h-screen                /* 🔹 full tinggi 1 layar */
        flex items-center           /* 🔹 konten di tengah vertikal */
        pt-24 pb-20
      "
    >
      {/* LIQUID ETHER BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <LiquidEther
          colors={["#295df6", "#ffba08", "#295df6"]}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* LEFT – TEXT */}
          <div className="space-y-4 text-white">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-slate-200">
              PORTFOLIO
            </p>

            <div className="space-y-1">
              <SplitText
                text="Hi, I'm Syahra 👋🏻"
                className="text-3xl md:text-4xl font-extrabold"
                delay={100}
                duration={0.6}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                textAlign="left"
              />
                {/* Line 2 – both animated, both white */}
                <div className="flex flex-wrap items-baseline gap-2">
  {/* DecryptedText 1 – and I’ll show you */}
  <DecryptedText
    text="and I’ll show you"
    animateOn="view"
    revealDirection="center"
    speed={90}
    maxIterations={18}
    characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
    className="text-3xl md:text-4xl font-extrabold text-white"
    parentClassName="inline-block"
    encryptedClassName="opacity-70"
  />

  {/* DecryptedText 2 – Eduna */}
  <DecryptedText
    text="Eduna"
    animateOn="view"
    revealDirection="center"
    speed={90}
    maxIterations={18}
    characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
    className="text-3xl md:text-4xl font-extrabold text-white"
    parentClassName="inline-block"
    encryptedClassName="opacity-70"
  />
 </div>
            </div>
          </div>

          {/* RIGHT – CARD SWAP + PNG */}
          <div className="flex justify-center md:justify-end">
            <div className="relative h-[260px] md:h-[340px] w-full max-w-md">
              <CardSwap
                cardDistance={60}
                verticalDistance={70}
                delay={5000}
                pauseOnHover={false}
              >
<Card>
  <div className="relative h-full w-full rounded-3xl overflow-hidden border border-white/10 bg-black/60 backdrop-blur-xl">
    {/* LOGO background kecil */}
    <div className="absolute inset-0 flex items-center justify-center">
      <img
        src="/eduna-21.svg"   // pastikan file ada di /public
        alt="Eduna overview"
        className="w-50 md:w-50 opacity-80 object-contain"
      />
    </div>

    {/* TEXT */}
    <div className="relative h-full p-5 flex flex-col justify-between">
      <div className="text-[11px] uppercase tracking-[0.18em] text-slate-200">
        Eduna
      </div>

      <div>
        <p className="text-lg font-extrabold bg-gradient-to-r 
          from-[#3B82F6] via-[#A855F7] to-[#F59E0B] 
          bg-clip-text text-transparent leading-snug"
        >
          Educational tourism,
          <br /> made playful.
        </p>

        <p className="mt-2 text-xs text-slate-200 max-w-xs">
          Discover how Eduna turns Batam’s cultural spots into
          bite-sized, interactive stories for Gen Z.
        </p>
      </div>
    </div>
  </div>
</Card>
                {/* CARD 2 – PRODUCT ROLE */}
                <Card>
                  <div className="relative h-full w-full rounded-3xl overflow-hidden border border-white/10 bg-black/60">
                    <img
                      src="/team-natnus.svg"   // 🔹 PNG kedua
                      alt="Eduna roles"
                      className="absolute inset-0 w-full h-full object-cover opacity-70"
                    />
                    <div className="relative h-full p-5 flex flex-col justify-between">
                      <div className="text-[11px] uppercase tracking-[0.18em] text-slate-200">
                        Product Role
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-white">
                          Hustler, Hipster, Hacker.
                        </p>
                        <p className="mt-2 text-xs text-slate-200 max-w-xs">
                          From research and strategy to UI and frontend, this
                          case study walks through how we built Eduna together.
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* CARD 3 – CASE STUDY */}
                <Card>
                  <div className="relative h-full w-full rounded-3xl overflow-hidden border border-white/10 bg-black/60">
                    <img
                      src="/Laptop.svg"   // 🔹 PNG ketiga
                      alt="Eduna case study"
                      className="absolute inset-0 w-full h-full object-cover opacity-70"
                    />
                    <div className="relative h-full p-5 flex flex-col justify-between">
                      <div className="text-[11px] uppercase tracking-[0.18em] text-slate-200">
                        Case Study
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-white">
                          From problem
                          <br /> to prototype.
                        </p>
                        <p className="mt-2 text-xs text-slate-200 max-w-xs">
                          Research insights, solution concept, and hi-fi screens —
                          all focused on improving the Gen Z learning journey.
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </CardSwap>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroLanding;