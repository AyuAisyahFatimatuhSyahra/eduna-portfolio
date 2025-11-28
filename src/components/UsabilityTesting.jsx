const UsabilityTesting = () => {
    return (
      <div className="space-y-6">
        <h2 className="text-xs font-semibold tracking-[0.22em] text-[#1d4ed8] uppercase">
          Usability Testing Result
        </h2>
  
        <h3 className="text-2xl font-semibold text-slate-900">
          Testing Eduna with real users.
        </h3>
  
        <p className="text-sm text-slate-600 max-w-2xl">
          Once the hi-fi prototype was ready, we invited target users to try Eduna. 
          The goal was to understand how easily they could explore the content, 
          complete challenges, and experience Batam through an interactive, digital journey.
        </p>
  
        <div className="grid md:grid-cols-3 gap-5 text-sm">
          
          {/* Overall Score */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-1">
              Overall Score
            </p>
            <p className="text-3xl font-bold text-[#1d4ed8] mb-1">4.5 / 5</p>
            <p className="text-[13px] text-slate-600">
              Users found Eduna simple, intuitive, and visually pleasant to navigate 
              making it easy for them to explore Batam through structured modules.
            </p>
          </div>
  
          {/* What Users Loved */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-1">
              What Users Loved
            </p>
            <ul className="text-[13px] text-slate-600 space-y-1.5">
              <li>• Clean, modern layout that feels friendly and easy to follow.</li>
              <li>• Learning flow feels light, especially for Gen Z audiences.</li>
              <li>• Interactive content keeps users engaged throughout their journey.</li>
            </ul>
          </div>
  
          {/* Next Iterations */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-1">
              Next Iterations
            </p>
            <ul className="text-[13px] text-slate-600 space-y-1.5">
              <li>• Refine spacing and hierarchy to enhance readability even further.</li>
              <li>• Improve button labels to make each action even more obvious.</li>
              <li>• Introduce a light onboarding moment for first-time users.</li>
            </ul>
          </div>
        </div>
      </div>
    )
  }
  
  export default UsabilityTesting