import HeroLanding from "./components/HeroLanding";
import HeroOverview from "./components/HeroOverview";
import RoleSection from "./components/RoleSection";
import MeetOurTeam from "./components/MeetOurTeam";
import ProblemStatement from "./components/ProblemStatement";
import ResearchProcess from "./components/ResearchProcess";
import SolutionConcept from "./components/SolutionConcept";
import SiteMapUserFlow from "./components/SiteMapUserFlow";
import HiFiPrototype from "./components/HiFiPrototype";
import UsabilityTesting from "./components/UsabilityTesting";
import ThankYouSection from "./components/ThankYouSection";
import Footer from "./components/Footer";
import ToolsUsed from "./components/ToolsUsed";

function App() {
  return (
    <div className="min-h-screen bg-white">
    {/* NAVBAR */}
<header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-black/5">
  <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
    
    {/* LOGO */}
    <div className="flex items-center gap-2">
      <img
        src="/logo-eduna-01.png"
        alt="Eduna Logo"
        className="w-9 h-9 object-contain rounded-lg shadow-sm"
      />
      <div className="flex flex-col leading-none">
        <span className="text-edBlue font-semibold text-sm">Eduna</span>
        <span className="text-[10px] text-gray-500">Educational Tourism</span>
      </div>
    </div>

    {/* NAV LINKS – MAX 6 */}
    <div className="hidden md:flex items-center gap-6 text-[13px] text-gray-700 font-medium">
      <a href="#hero" className="hover:text-edBlue transition">Home</a>
      <a href="#overview" className="hover:text-edBlue transition">Overview</a>
      <a href="#role" className="hover:text-edBlue transition">My Role</a>
      <a href="#team" className="hover:text-edBlue transition">Team</a>
      <a href="#problem" className="hover:text-edBlue transition">Problem</a>
      <a href="#solution" className="hover:text-edBlue transition">Solution</a>
      {/* Jika kamu tetap mau Solution masuk 6, hapus salah satu di atas */}
      {/* <a href="#solution" className="hover:text-edBlue transition">Solution</a> */}
    </div>

  </nav>
</header>

      {/* MAIN CONTENT */}
      <main>
        {/* HERO LANDING (Hi, I'm Syahra + laptop) */}
        <section id="hero">
          <HeroLanding />
        </section>

        {/* PAGE 1 – OVERVIEW */}
        <section
          id="overview"
          className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12 md:pt-14 md:pb-16"
        >
          <HeroOverview />
        </section>

        {/* PAGE 2 – MY ROLE */}
        <section id="role" className="bg-white border-t border-black/5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-12">
            <RoleSection />
          </div>
        </section>

        {/* PAGE 3 – MEET OUR TEAM */}
        <section id="team" className="bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
            <MeetOurTeam />
          </div>
        </section>

        {/* PAGE 4 – PROBLEM STATEMENT */}
        <section id="problem" className="bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
            <ProblemStatement />
          </div>
        </section>

        {/* PAGE 5 – RESEARCH PROCESS & FINDINGS */}
        <section id="research" className="bg-[#F7F8FF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
            <ResearchProcess />
          </div>
        </section>

        {/* PAGE 6 – SOLUTION CONCEPT */}
        <section id="solution" className="bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
            <SolutionConcept />
          </div>
        </section>

        {/* PAGE 7 – TIMELINE / “SITEMAP & USER FLOW” */}
        <section id="sitemap" className="bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
            <SiteMapUserFlow />
          </div>
        </section>

        {/* PAGE 8 – HI-FI PROTOTYPE */}
        <section id="prototype" className="bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
            <HiFiPrototype />
          </div>
        </section>

        {/* PAGE 9 – USABILITY TESTING */}
        <section
          id="usability"
          className="bg-[#F7F8FF] border-t border-black/5"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
            <UsabilityTesting />
          </div>
        </section>
        {/* PAGE – TOOLS USED */}
<section id="tools">
  <ToolsUsed />
</section>

        {/* THANK YOU SECTION */}
        <ThankYouSection />
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default App;