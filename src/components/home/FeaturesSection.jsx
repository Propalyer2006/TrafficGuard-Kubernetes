import { Camera, Search, CreditCard, FileCheck, Bell, Shield } from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Report Violations",
    description: "Easily report traffic violations with photo evidence, location details, and vehicle information.",
    color: "primary",
  },
  {
    icon: Search,
    title: "Check Violations",
    description: "Search and view your pending violations by vehicle number or violation ID.",
    color: "secondary",
  },
  {
    icon: CreditCard,
    title: "Pay Fines Online",
    description: "Secure and instant online payment for traffic fines using multiple payment methods.",
    color: "accent",
  },
  {
    icon: FileCheck,
    title: "Download Receipts",
    description: "Get digital receipts and challans instantly after successful payment.",
    color: "success",
  },
  {
    icon: Bell,
    title: "Status Tracking",
    description: "Track the status of your reports and violations in real-time.",
    color: "warning",
  },
  {
    icon: Shield,
    title: "Secure Platform",
    description: "Your data is protected with enterprise-grade security measures.",
    color: "primary",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-3">
            Features
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Everything You Need in One Platform
          </h2>
          <p className="text-muted-foreground text-lg">
            A comprehensive solution for traffic violation management, designed for both citizens and authorities.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover border border-border/50 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110 ${feature.color === 'primary' ? 'gradient-hero' :
                  feature.color === 'secondary' ? 'bg-secondary' :
                    feature.color === 'accent' ? 'gradient-accent' :
                      feature.color === 'success' ? 'bg-success' :
                        'bg-warning'
                }`}>
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
