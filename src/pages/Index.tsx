import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import CertificationsSection from "@/components/CertificationsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Rohit Ranjan | Full-Stack Mobile & Web Developer</title>
        <meta
          name="description"
          content="Portfolio of Rohit Ranjan - Full-Stack Developer specializing in Flutter, React.js, and Node.js. Building innovative mobile applications and web solutions."
        />
        <meta
          name="keywords"
          content="Rohit Ranjan, Flutter Developer, React Developer, Full Stack Developer, Mobile App Developer, Web Developer"
        />
        <meta property="og:title" content="Rohit Ranjan | Full-Stack Developer" />
        <meta
          property="og:description"
          content="Full-Stack Developer specializing in Flutter, React.js, and Node.js"
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://rohitranjan753.github.io/" />
      </Helmet>

      <main className="min-h-screen bg-background">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificationsSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
};

export default Index;
