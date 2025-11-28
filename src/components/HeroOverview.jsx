import React, { useEffect, useState } from "react";

const HeroOverview = () => {
  const [showSecond, setShowSecond] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowSecond(true), 900);
    return () => clearTimeout(t1);
  }, []);

  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      {/* Text kiri */}
      <div className="space-y-4 animate-fadeUp">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-edYellow/15 text-[11px] text-yellow-900">
          <span className="w-2 h-2 rounded-full bg-edYellow" />
          <span>Eduna – Educational Tourism Website</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-edBlue">
          Overview{" "}
          <span className="text-edDark">
            Educational Tourism for Gen&nbsp;Z in Batam.
          </span>
        </h1>

        <p className="text-sm sm:text-[15px] text-gray-600 max-w-xl">
          Eduna is a digital platform that helps young travelers explore Batam
          through interactive learning modules, challenges, and community
          sharing. This portfolio page showcases how I contributed as the
          <span className="font-semibold"> Hustler</span> of the team.
        </p>

        {/* Logo Eduna & Natura Nusa */}
        <div className="flex items-center gap-4 pt-2">
          <div className="flex items-center gap-2">
            <img
              src="/eduna-21.svg"
              alt="Eduna Logo"
              className="w-9 h-9 rounded-full object-contain bg-white shadow-sm"
            />
            <div>
              <div className="text-[11px] font-semibold text-edDark">Eduna</div>
              <div className="text-[10px] text-gray-500">
                Educational Tourism Website
              </div>
            </div>
          </div>

          <div className="h-8 w-px bg-gray-200" />

          <div className="flex items-center gap-2">
            <img
              src="/natura nusa.svg"
              alt="Natura Nusa Logo"
              className="w-9 h-9 rounded-full object-contain bg-white shadow-sm"
            />
            <div>
              <div className="text-[11px] font-semibold text-edDark">
                Natura Nusa
              </div>
              <div className="text-[10px] text-gray-500">
                Edutourism Team Project
              </div>
            </div>
          </div>
        </div>

        {/* Meta info */}
        <div className="flex flex-wrap gap-6 pt-4 text-[11px] text-gray-500">
          <div>
            <div className="font-semibold text-edDark text-xs">Role</div>
            Hustler – Product, Research, Strategy
          </div>
          <div>
            <div className="font-semibold text-edDark text-xs">Team</div>
            Hustler · Hipster · Hacker
          </div>
          <div>
            <div className="font-semibold text-edDark text-xs">Location</div>
            Batam · Museum Raja Ali Haji
          </div>
        </div>
      </div>

      {/* Gambar kanan: 1 laptop besar + 1 card kecil */}
      <div className="relative">
        {/* Glow background */}
        <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-br from-edBlue/10 via-edYellow/10 to-transparent blur-2xl -z-10" />

        <div className="relative w-full max-w-md mx-auto aspect-[4/3]">
          {/* Laptop utama */}
          <div className="absolute inset-0 flex items-center justify-center animate-fadeUp">
            <img
              src="/Laptop.svg"
              alt="Eduna Laptop Screen"
              className="w-full max-w-sm drop-shadow-xl rounded-2xl object-contain animate-floatSlow bg-white"
            />
          </div>

          {/* Gambar Explore (tanpa laptop) – lebih kecil */}
          <div
  className={`absolute right-[-40px] bottom-2 w-1/3 transition-all duration-700 ${
    showSecond
      ? "opacity-100 translate-x-0 translate-y-0"
      : "opacity-0 translate-x-[20px] translate-y-[20px]"
  }`}
>
  <img
    src="/Challenges.png"
    alt="Eduna explore screen"
    className="w-full rounded-2xl shadow-lg bg-white/90 animate-floatSlow"
  />
</div>
        </div>

        {/* Mini card info */}
        <div className="hidden sm:block absolute -left-5 -bottom-4 w-36 rounded-2xl bg-white shadow-lg border border-gray-100 p-3 animate-fadeUp">
          <div className="text-[10px] text-gray-500 mb-1">Usability Score</div>
          <div className="flex items-end gap-1">
            <div className="text-xl font-semibold text-edBlue">3.8</div>
            <div className="text-[10px] text-gray-400">/ 5</div>
          </div>
          <p className="text-[10px] text-gray-500 mt-1">
            Users feel confident and find Eduna easy to use.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroOverview;