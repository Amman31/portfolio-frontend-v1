import AboutMe from "../sections/AboutMe";
import BetweenProjectandContact from "../sections/BetweenProjectandContact";
import ContactMe from "../sections/ContactMe";
import Hero from "../sections/Hero";
import Projects from "../sections/Projects";
import Skills from "../sections/Skills";
import Social from "../sections/Social";
import Work from "../sections/Work";

const HomePage = () => {
   return (
      <div className="homePage">
         <Hero />
         <AboutMe />
         <Skills />
         <Work />
         <Projects />
         <BetweenProjectandContact />
         <ContactMe />
         <Social />
      </div>
   );
};

export default HomePage;

