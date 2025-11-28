const teamMembers = [
    {
      name: "IRFAN",
      role: "Hipster",
      image: "/irfan.svg",
      bg: "bg-[#FBBF24]",
    },
    {
      name: "IMAM",
      role: "Hacker",
      image: "/imam.svg",
      bg: "bg-[#2563EB]",
    },
    {
      name: "NAUFAL",
      role: "Hipster",
      image: "/naufal.svg",
      bg: "bg-[#FBBF24]",
    },
    {
      name: "MARVEL",
      role: "Hacker",
      image: "/marvel.svg",
      bg: "bg-[#2563EB]",
    },
  ];
  
  function TeamCard({ member }) {
    return (
      <div className="relative max-w-[200px] mx-auto">
        {/* Foto Kartu */}
        <div
          className={`${member.bg} rounded-[22px] overflow-hidden w-full aspect-[4/5] flex items-end justify-center shadow-md`}
        >
          <img
            src={member.image}
            alt={member.name}
            className="h-full object-cover object-center"
          />
        </div>
  
        {/* Label Nama */}
        <div className="absolute -bottom-5 left-4 right-4 flex items-stretch">
          <div className="w-8 h-8 bg-[#FBBF24] rounded-tl-xl rounded-br-xl flex items-center justify-center shadow">
            <span className="text-white text-sm leading-none">↗</span>
          </div>
  
          <div className="flex-1 bg-white shadow rounded-tr-xl rounded-br-xl px-3 py-1.5 border border-slate-100">
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-slate-900">
              {member.name}
            </p>
            <p className="text-[9px] text-slate-500">{member.role}</p>
          </div>
        </div>
      </div>
    );
  }
  
  export default function MeetOurTeam() {
    return (
      <div className="relative overflow-hidden py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* JUDUL & DESKRIPSI */}
          <div className="mb-12 text-center">
            <h2 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#2563EB] mb-2">
              Natura Nusa Team
            </h2>
  
            <h3 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
              <span className="text-[#FBBF24]">Meet Our</span>{" "}
              <span className="text-[#2563EB]">Team</span>
            </h3>
  
            <p className="text-sm text-slate-600 max-w-lg mx-auto">
              We are a team of two Hipsters and two Hackers who collaboratively
              designed, developed, and validated Eduna as an educational tourism
              experience.
            </p>
          </div>
  
          {/* BAGIAN BAWAH: GRID TEAM (KIRI) + LOGO (KANAN) */}
          <div className="mt-6 grid md:grid-cols-[2fr,1fr] gap-12 items-center">
            {/* KIRI: GRID TEAM 2x2 */}
            <div className="grid grid-cols-2 gap-10">
              {teamMembers.map((m, i) => (
                <TeamCard key={i} member={m} />
              ))}
            </div>
  
            {/* KANAN: LOGO NATURA NUSA */}
            <div className="flex justify-center md:justify-start">
              <img
                src="/natura nusa.svg"
                alt="Natura Nusa Logo"
                className="w-40 md:w-56 opacity-90"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }