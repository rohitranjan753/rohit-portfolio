import { MapPin, GraduationCap, Briefcase } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-gradient-card">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-mono tracking-wider uppercase">
              About Me
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Crafting Digital Experiences
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - Bio */}
            <div className="space-y-6">
              <p className="text-muted-foreground text-lg leading-relaxed">
                I'm a dedicated and passionate Software Developer specializing in
                creating innovative mobile applications and web solutions. With a
                strong foundation in software development, I have worked on
                multiple impactful projects, demonstrating my ability to thrive
                in dynamic and fast-paced environments.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                I'm particularly fascinated by emerging technologies and actively
                explore innovative tools to create efficient and user-centric
                solutions. Outside of work, I enjoy photography, especially
                capturing street and nature scenes.
              </p>
            </div>

            {/* Right side - Info cards */}
            <div className="space-y-4">
              <div className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">Patna, Bihar, India</p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-accent/10">
                    <GraduationCap className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Education</p>
                    <p className="font-medium">MCA, VIT (2022-2024)</p>
                    <p className="text-sm text-muted-foreground">
                      B.Sc. CS, Scottish Church College
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Briefcase className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Experience</p>
                    <p className="font-medium">2+ Years Professional</p>
                    <p className="text-sm text-muted-foreground">
                      Flutter, React.js, Node.js
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
