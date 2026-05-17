import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Search, CreditCard, ArrowRight, Shield } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 gradient-hero opacity-5"></div>
      <div className="absolute inset-0" style={{
        backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--primary) / 0.1) 0%, transparent 50%),
                          radial-gradient(circle at 75% 75%, hsl(var(--secondary) / 0.1) 0%, transparent 50%)`
      }}></div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 gradient-hero rounded-2xl opacity-10 animate-float"></div>
      <div className="absolute bottom-1/4 right-10 w-32 h-32 gradient-accent rounded-full opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-secondary/10 rounded-xl animate-float" style={{ animationDelay: '4s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 animate-fade-in">
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">Official Traffic Management Portal</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-slide-up">
            Traffic Violation
            <span className="block text-gradient">Reporting & Fine Payment</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Report traffic violations, check your fines, and make payments online.
            A citizen-driven initiative for safer roads and efficient traffic management.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Link to="/report">
              <Button variant="hero" size="lg" className="w-full sm:w-auto gap-2">
                <AlertTriangle className="w-5 h-5" />
                Report a Violation
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/check-violations">
              <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2">
                <Search className="w-5 h-5" />
                Check Your Violations
              </Button>
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            {[
              { value: "10,000+", label: "Violations Reported" },
              { value: "₹50L+", label: "Fines Collected" },
              { value: "5,000+", label: "Active Users" },
              { value: "98%", label: "Compliance Rate" },
            ].map((stat, index) => (
              <div key={index} className="bg-card/80 backdrop-blur-sm rounded-2xl p-4 shadow-card border border-border/50">
                <div className="font-display text-2xl sm:text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(var(--background))" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
