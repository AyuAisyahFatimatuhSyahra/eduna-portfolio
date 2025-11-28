import ProfileCard from '../component/ProfileCard'

const RoleSection = () => {
  return (
    <div className="grid md:grid-cols-[1.2fr,1fr] gap-10 items-start">
      {/* KIRI – Text + Responsibilities */}
      <div>
        <h2 className="text-xs font-semibold tracking-[0.22em] text-[#1d4ed8] uppercase mb-2">
          My Role · Hustler
        </h2>

        <h3 className="text-xl font-semibold mb-3 text-slate-900 leading-snug">
          Leading research, strategy, and execution for the Eduna product.
        </h3>

        <p className="text-sm text-slate-600 mb-6 leading-relaxed">
          As the Hustler in the Eduna team, I focused on validating the problem,
          shaping the product direction, and keeping the team aligned with Gen Z
          travelers&apos; needs.
        </p>

        {/* RESPONSIBILITIES */}
        <div className="space-y-5 text-sm text-slate-700">
          <div>
            <div className="font-semibold text-[13px] text-slate-900 mb-1">
              1 · Research & User Understanding
            </div>
            <ul className="list-disc list-inside text-[13px] text-slate-600 space-y-1">
              <li>Designed and distributed a survey for 28 respondents.</li>
              <li>Turned raw data into clear, actionable problem statements.</li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-[13px] text-slate-900 mb-1">
              2 · Timeline & Team Coordination
            </div>
            <ul className="list-disc list-inside text-[13px] text-slate-600 space-y-1">
              <li>Planned sprints from research → design → prototype.</li>
              <li>Defined the MVP: Explore, Learn, Challenge, Community.</li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-[13px] text-slate-900 mb-1">
              3 · Product Strategy & UX Support
            </div>
            <ul className="list-disc list-inside text-[13px] text-slate-600 space-y-1">
              <li>Translated insights into features and user flows for Gen&nbsp;Z.</li>
              <li>Reviewed sitemap and journeys to keep the experience simple.</li>
              <li>Acted as a bridge between design and development.</li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-[13px] text-slate-900 mb-1">
              4 · Usability Testing & Storytelling
            </div>
            <ul className="list-disc list-inside text-[13px] text-slate-600 space-y-1">
              <li>Prepared testing scenarios and moderated remote sessions.</li>
              <li>Crafted the final pitch narrative so Eduna sounds.</li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-[13px] text-slate-900 mb-1">
              Bonus · Frontend & UI/UX Support
            </div>
            <ul className="list-disc list-inside text-[13px] text-slate-600 space-y-1">
              <li>Helped with frontend structure and Tailwind styling.</li>
              <li>Gave UI/UX feedback to keep the interface Gen&nbsp;Z-friendly.</li>
              <li>Did final visual and UX checks before the handoff.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* KANAN – Profile Card ReactBits */}
      <div className="flex justify-center">
        <ProfileCard
          name="Ayu Aisyah F. S"
          title="Hustler · Product Management"
          handle="syahra"
          status="Online"
          contactText="View LinkedIn"
          avatarUrl="/syahra.png" // foto di folder public
          showUserInfo={true}
          enableTilt={true}
          enableMobileTilt={false}
          onContactClick={() => {
            window.open('https://www.linkedin.com/in/ayu-aisyah-syahra', '_blank')
          }}
        />
      </div>
    </div>
  )
}

export default RoleSection