import "./App.css";
import { Hero } from "../components";
import { tegallalangRiceTerracesBaliLandscape } from "../assets";
import { AboutSection, CommunitySection, ResourcesSection, SenateSection } from "../sections";

function App() {
  return (
    <>
      <Hero
        title="Southeast Asian Community"
        subtitle="at Cal"
        backgroundImage={tegallalangRiceTerracesBaliLandscape}
      />
      <AboutSection />
      <CommunitySection />
      <ResourcesSection />
      <SenateSection />
      <footer className="site-footer">
        <a href="https://www.ocf.berkeley.edu/">
          <img
            src="https://www.ocf.berkeley.edu/hosting-logos/ocf-hosted-penguin.svg"
            alt="Hosted by the OCF"
            width="150"
            height="60"
          />
        </a>
        <p>
          We are a student group acting independently of the University of California.
          We take full responsibility for our organization and this web site.
        </p>
      </footer>
    </>
  );
}

export default App;
