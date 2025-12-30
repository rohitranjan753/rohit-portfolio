import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Flutter & Dart - The Complete Guide [2023 Edition]",
    issuer: "Udemy",
    category: "Mobile Development",
  },
  {
    title: "Network Security Fundamentals",
    issuer: "Certification Authority",
    category: "Security",
  },
  {
    title: "HTML, CSS, JavaScript, ReactJS",
    issuer: "Web Development Course",
    category: "Frontend",
  },
  {
    title: "Crash Course on Python",
    issuer: "Google/Coursera",
    category: "Programming",
  },
  {
    title: "Front-end Sprint: Who Will Cross the Finish Line First?",
    issuer: "Competition/Course",
    category: "Frontend",
  },
];

const categoryColors: Record<string, string> = {
  "Mobile Development": "bg-primary/10 text-primary",
  Security: "bg-red-500/10 text-red-400",
  Frontend: "bg-accent/10 text-accent",
  Programming: "bg-green-500/10 text-green-400",
};

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-24 bg-gradient-card">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-mono tracking-wider uppercase">
              Certifications
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Credentials & Learning
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Continuous learning and professional development through industry-recognized certifications.
            </p>
          </div>

          {/* Certifications grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:glow-primary transition-all">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold group-hover:text-primary transition-colors">
                        {cert.title}
                      </h3>
                      <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {cert.issuer}
                    </p>
                    <span
                      className={`inline-block mt-3 px-2 py-1 rounded-md text-xs font-medium ${
                        categoryColors[cert.category] || "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      {cert.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
