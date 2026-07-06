import { Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Karnival Technologies",
    role: "Flutter Developer",
    duration: "April 2025 – Present",
    location: "Gurugram, India",
    highlights: [
      "Ported Karnival POS from Android/iOS to Windows and deployed to the Microsoft Store via a dedicated GitHub Actions CI/CD pipeline",
      "Developed the Sparkle retail app for Aditya Birla's Indriya stores, delivering Android and responsive Web applications",
      "Built native Android/iOS integrations for PAN OCR and secure file downloads via Flutter Platform Channels; published the pancard_scanner plugin on Pub.dev",
      "Automated Android and Windows releases with GitHub Actions and implemented Passwordless Authentication for store operators",
      "Improved reliability through comprehensive Bloc, utility, and Widget Testing, reducing regression issues",
      "Built a Computer Vision pipeline using YOLO and TensorFlow Lite for offline weight recognition in Flutter",
    ],
  },
  {
    company: "Mitt Arv",
    role: "Software Engineer",
    duration: "September 2023 – April 2025",
    location: "Hyderabad, India",
    highlights: [
      "Developed features for a fintech legacy-planning platform, delivering secure cross-platform experiences for Android and iOS users",
      "Led the iOS platform expansion and successfully published the application to the Apple App Store",
      "Improved application performance using SQFlite caching and optimised state management with GetX",
      "Upgraded the Flutter SDK and project dependencies while ensuring production stability",
      "Represented Mitt Arv at the Singapore FinTech Festival — ranked among the Top 20 global startups",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 bg-gradient-card">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-mono tracking-wider uppercase">
              Experience
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Professional Journey
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

            {/* Experience items */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-[7px] md:-translate-x-1/2 glow-primary" />

                  {/* Content card */}
                  <div className="ml-8 md:ml-0 md:w-1/2 glass-card rounded-2xl p-8 hover:border-primary/30 transition-all duration-300">
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                        {exp.company}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{exp.role}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-muted-foreground text-sm"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
