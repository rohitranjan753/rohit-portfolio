import { 
  Smartphone, 
  Globe, 
  Server, 
  Database,
  GitBranch,
  Layers,
  Code2,
  FileCode,
  Braces,
  Terminal,
  Workflow,
  Box
} from "lucide-react";

const skills = [
  {
    category: "Mobile Development",
    icon: Smartphone,
    items: [
      { name: "Flutter", icon: "🦋" },
      { name: "Dart", icon: "🎯" },
      { name: "iOS", icon: "🍎" },
      { name: "GetX", icon: "⚡" },
      { name: "Provider", icon: "🔄" },
    ],
  },
  {
    category: "Frontend",
    icon: Globe,
    items: [
      { name: "React.js", icon: "⚛️" },
      { name: "TypeScript", icon: "📘" },
      { name: "JavaScript", icon: "🟨" },
      { name: "HTML5", icon: "🌐" },
      { name: "CSS3", icon: "🎨" },
    ],
  },
  {
    category: "Backend",
    icon: Server,
    items: [
      { name: "Node.js", icon: "💚" },
      { name: "REST APIs", icon: "🔗" },
      { name: "SQL", icon: "🗃️" },
      { name: "Python", icon: "🐍" },
      { name: "Firebase", icon: "🔥" },
    ],
  },
  {
    category: "Tools & DevOps",
    icon: Workflow,
    items: [
      { name: "Git", icon: "📦" },
      { name: "GitHub", icon: "🐙" },
      { name: "CI/CD", icon: "🚀" },
      { name: "App Store", icon: "📱" },
      { name: "Play Store", icon: "▶️" },
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-mono tracking-wider uppercase">
              Skills
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Technical Expertise
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              A comprehensive toolkit for building modern, scalable applications
              across mobile and web platforms.
            </p>
          </div>

          {/* Skills grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((category) => (
              <div
                key={category.category}
                className="glass-card rounded-2xl p-8 hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <category.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">
                    {category.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2 px-4 py-3 rounded-xl bg-secondary/50 hover:bg-secondary hover:border-primary/30 border border-transparent transition-all duration-300 group"
                    >
                      <span className="text-xl">{skill.icon}</span>
                      <span className="text-sm font-medium group-hover:text-primary transition-colors">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
