import { Card, CardContent } from "@/components/ui/card";
import { Shield, Target, Eye, Users, Award, Globe } from "lucide-react";

const teamMembers = [
  { name: "Traffic Control Department", role: "Government Partner", description: "Official traffic management authority" },
  { name: "Technical Team", role: "Development", description: "Building and maintaining the platform" },
  { name: "Support Team", role: "Customer Service", description: "24/7 assistance for users" },
];

const stats = [
  { value: "10,000+", label: "Violations Reported" },
  { value: "50+", label: "Cities Covered" },
  { value: "98%", label: "Resolution Rate" },
  { value: "24/7", label: "Support Available" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">About Us</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              Making Roads Safer Together
            </h1>
            <p className="text-muted-foreground text-lg">
              TrafficGuard is a citizen-driven initiative to improve road safety through
              efficient violation reporting and fine management.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="hover:shadow-card-hover transition-shadow">
              <CardContent className="pt-8 pb-8">
                <div className="w-14 h-14 gradient-hero rounded-xl flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-primary-foreground" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To create a transparent and efficient traffic violation reporting system that
                  empowers citizens to contribute to road safety while ensuring fair and timely
                  resolution of traffic violations.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-card-hover transition-shadow">
              <CardContent className="pt-8 pb-8">
                <div className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-secondary-foreground" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To build safer roads by fostering a culture of responsible driving and
                  accountability. We envision a future where traffic violations are minimized
                  through awareness and efficient enforcement.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Stats */}
          <div className="gradient-hero rounded-3xl p-8 md:p-12 mb-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
                    {stat.value}
                  </div>
                  <div className="text-primary-foreground/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Values */}
          <section className="mb-16">
            <h2 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
              Our Core Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="text-center hover:shadow-card-hover transition-shadow">
                <CardContent className="pt-8 pb-8">
                  <div className="w-14 h-14 bg-success/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                    <Shield className="w-7 h-7 text-success" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">Transparency</h3>
                  <p className="text-muted-foreground">
                    Clear and honest communication in all our processes
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-card-hover transition-shadow">
                <CardContent className="pt-8 pb-8">
                  <div className="w-14 h-14 bg-warning/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                    <Award className="w-7 h-7 text-warning" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">Accountability</h3>
                  <p className="text-muted-foreground">
                    Taking responsibility for road safety together
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-card-hover transition-shadow">
                <CardContent className="pt-8 pb-8">
                  <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                    <Globe className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">Accessibility</h3>
                  <p className="text-muted-foreground">
                    Making traffic management services available to all
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Team */}
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
              Our Partners
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {teamMembers.map((member, index) => (
                <Card key={index} className="text-center hover:shadow-card-hover transition-shadow">
                  <CardContent className="pt-8 pb-8">
                    <div className="w-20 h-20 gradient-hero rounded-full flex items-center justify-center mb-4 mx-auto">
                      <Users className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{member.name}</h3>
                    <p className="text-primary font-medium text-sm mb-2">{member.role}</p>
                    <p className="text-muted-foreground text-sm">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default About;
