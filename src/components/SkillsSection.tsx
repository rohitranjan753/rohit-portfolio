const skills = [
  {
    category: "Mobile Development",
    items: [
      { name: "Flutter", level: 95 },
      { name: "Dart", level: 95 },
      { name: "iOS (Cocoa Touch)", level: 80 },
      { name: "App Store Deployment", level: 90 },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "HTML/CSS", level: 95 },
      { name: "JavaScript", level: 90 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: 85 },
      { name: "SQL", level: 80 },
      { name: "REST APIs", level: 90 },
      { name: "Python", level: 75 },
    ],
  },
  {
    category: "Tools & Others",
    items: [
      { name: "GetX", level: 90 },
      { name: "Provider", level: 85 },
      { name: "Git/GitHub", level: 90 },
      { name: "CI/CD Pipelines", level: 85 },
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
                <h3 className="text-xl font-semibold mb-6 text-gradient">
                  {category.category}
                </h3>
                <div className="space-y-5">
                  {category.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-primary rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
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
