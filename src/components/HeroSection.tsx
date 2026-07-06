import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import ghibliAvatar from "@/assets/ghibli-avatar.png";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-hero">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-glow delay-300" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-border/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-border/10 rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Ghibli Avatar */}
          <div className="mb-8 animate-fade-in">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30 rounded-full blur-2xl animate-pulse-glow" />
              <img
                src={ghibliAvatar}
                alt="Rohit Ranjan - Ghibli Style Avatar"
                className="relative w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-primary/30 shadow-2xl animate-float"
              />
            </div>
          </div>

          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 animate-fade-in delay-100">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-muted-foreground">
              Available for opportunities
            </span>
          </div>

          {/* Name and title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up delay-200">
            Hi, I'm{" "}
            <span className="text-gradient">Rohit Ranjan</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 animate-slide-up delay-300">
            Flutter & Mobile Engineer
          </p>
          <p className="text-lg text-muted-foreground/80 mb-8 animate-slide-up delay-400 max-w-2xl mx-auto">
            Specializing in <span className="text-primary">Flutter</span>,{" "}
            <span className="text-primary">Computer Vision</span>, and{" "}
            <span className="text-primary">cross-platform development</span> — shipping apps to Play Store, App Store, and Microsoft Store.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12 animate-slide-up delay-500">
            <Button variant="hero" size="lg" asChild>
              <a href="#projects">View Projects</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center gap-4 animate-slide-up delay-500">
            <a
              href="https://www.linkedin.com/in/rohitranjan753"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-card hover:border-primary/50 hover:glow-primary transition-all duration-300"
            >
              <Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary" />
            </a>
            <a
              href="https://github.com/rohitranjan753"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-card hover:border-primary/50 hover:glow-primary transition-all duration-300"
            >
              <Github className="w-5 h-5 text-muted-foreground hover:text-primary" />
            </a>
            <a
              href="mailto:rohitranjan0753@gmail.com"
              className="p-3 rounded-xl glass-card hover:border-primary/50 hover:glow-primary transition-all duration-300"
            >
              <Mail className="w-5 h-5 text-muted-foreground hover:text-primary" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <span className="text-xs">Scroll</span>
          <ArrowDown className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
