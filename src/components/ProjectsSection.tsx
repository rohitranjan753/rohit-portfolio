import { ExternalLink, Github, Smartphone, Package } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "QuickBill",
    description:
      "Self-checkout platform enabling customers to scan products, pay digitally, and skip billing queues. Backend built with Node.js and Supabase for authentication, inventory, transactions, and order management. Razorpay Payment Gateway integrated with Bloc architecture.",
    tags: ["Flutter", "Node.js", "Supabase", "Razorpay", "Bloc"],
    type: "mobile",
    githubUrl: null,
    liveUrl: "https://quickbill-web-murex.vercel.app/",
    storeLabel: "Live Demo",
  },
  {
    title: "Swapify",
    description:
      "Flutter marketplace app for campus buying, selling, and renting. Integrated Firebase Authentication, Cloud Firestore, and real-time chat for seamless peer-to-peer communication between students.",
    tags: ["Flutter", "Firebase", "Firestore", "Real-time Chat"],
    type: "mobile",
    githubUrl: "https://github.com/rohitranjan753/swapify",
    liveUrl: "https://play.google.com/store/apps",
    storeLabel: "Play Store",
  },
];

const openSource = [
  {
    title: "pancard_scanner",
    description:
      "Flutter plugin for OCR-based PAN card scanning and information extraction using Flutter Platform Channels for native Android and iOS integration.",
    tags: ["Flutter", "Dart", "OCR", "Platform Channels"],
    pubUrl: "https://pub.dev/packages/pancard_scanner",
    githubUrl: "https://github.com/rohitranjan753/pancard_scanner",
  },
  {
    title: "ticktock",
    description:
      "Highly customizable countdown timer package for Flutter with flexible configuration options for any countdown use-case.",
    tags: ["Flutter", "Dart", "Package"],
    pubUrl: "https://pub.dev/packages/ticktock",
    githubUrl: "https://github.com/rohitranjan753/ticktock",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-mono tracking-wider uppercase">
              Projects
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Featured Work
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Personal and open-source projects showcasing my expertise in
              Flutter and cross-platform development.
            </p>
          </div>

          {/* Personal Projects */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {projects.map((project, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Smartphone className="w-5 h-5 text-primary" />
                  </div>
                  <span className="px-2 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                    Featured
                  </span>
                </div>

                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </a>
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        {project.storeLabel}
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Open Source */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-xl bg-accent/10">
                <Package className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-2xl font-semibold">Open Source</h3>
              <div className="flex-1 h-px bg-border" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {openSource.map((pkg, index) => (
                <div
                  key={index}
                  className="glass-card rounded-2xl p-6 hover:border-accent/30 transition-all duration-300 group flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors">
                      <Package className="w-5 h-5 text-accent" />
                    </div>
                    <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      Pub.dev
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold mb-3 font-mono group-hover:text-accent transition-colors">
                    {pkg.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
                    {pkg.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {pkg.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent" asChild>
                      <a href={pkg.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </a>
                    </Button>
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent" asChild>
                      <a href={pkg.pubUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Pub.dev
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* GitHub CTA */}
          <div className="text-center mt-8">
            <Button variant="outline" size="lg" asChild>
              <a href="https://github.com/rohitranjan753" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2" />
                View All on GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
