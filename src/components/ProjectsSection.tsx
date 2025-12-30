import { ExternalLink, Github, Smartphone, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Offline-First POS System",
    description:
      "Complete Point of Sale system with offline-first architecture, sync strategy, and conflict resolution. Features passwordless authentication and optimized performance.",
    tags: ["Flutter", "Dart", "SQLite", "GetX"],
    type: "mobile",
    featured: true,
  },
  {
    title: "Collaboration Platform",
    description:
      "Feature-rich platform enabling users to create groups, share assets, and manage information using advanced access metrics.",
    tags: ["Flutter", "Firebase", "Provider"],
    type: "mobile",
    featured: true,
  },
  {
    title: "Country-Specific Asset Management",
    description:
      "Web-based asset management tool that tailors asset handling based on user locations, enhancing operational efficiency.",
    tags: ["React.js", "Node.js", "REST APIs"],
    type: "web",
    featured: true,
  },
  {
    title: "HRM Tool",
    description:
      "Human Resource Management system for employee information management and tracking. Led a team of two developers.",
    tags: ["React.js", "Node.js", "SQL"],
    type: "web",
    featured: false,
  },
  {
    title: "Company Website Revamp",
    description:
      "Complete UI/UX overhaul of company website to improve user navigation and overall engagement.",
    tags: ["React.js", "CSS", "Responsive Design"],
    type: "web",
    featured: false,
  },
  {
    title: "iOS App Migration",
    description:
      "Successfully transitioned Android app to iOS, overcoming technical challenges and ensuring smooth App Store launch.",
    tags: ["Flutter", "iOS", "Cocoa Touch"],
    type: "mobile",
    featured: false,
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
              A selection of projects I've worked on, showcasing my expertise in
              mobile and web development.
            </p>
          </div>

          {/* Projects grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group ${
                  project.featured ? "md:col-span-1" : ""
                }`}
              >
                {/* Project type icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    {project.type === "mobile" ? (
                      <Smartphone className="w-5 h-5 text-primary" />
                    ) : (
                      <Globe className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  {project.featured && (
                    <span className="px-2 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                      Featured
                    </span>
                  )}
                </div>

                {/* Project info */}
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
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

                {/* Links */}
                <div className="flex items-center gap-3">
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                    <Github className="w-4 h-4 mr-1" />
                    Code
                  </Button>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Live
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
