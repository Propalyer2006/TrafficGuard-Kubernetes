import { Camera, Search, CreditCard, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Camera,
    step: "01",
    title: "Report a Violation",
    description: "Capture photo evidence and submit violation details including vehicle number, location, and type of violation.",
  },
  {
    icon: Search,
    step: "02",
    title: "Verification",
    description: "Our team verifies the reported violation and sends a challan to the vehicle owner.",
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Pay Online",
    description: "Vehicle owners can check their violations and pay fines securely through our online portal.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Case Closed",
    description: "Once paid, the violation is marked as resolved and a digital receipt is generated.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-3">
            Process
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg">
            A simple 4-step process from reporting to resolution
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" style={{ left: '12.5%', right: '12.5%' }}></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50 hover:shadow-card-hover transition-all duration-300 h-full">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-6 bg-secondary text-secondary-foreground text-sm font-bold px-3 py-1 rounded-full">
                    {step.step}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 gradient-hero rounded-2xl flex items-center justify-center mb-5 mt-2">
                    <step.icon className="w-8 h-8 text-primary-foreground" />
                  </div>

                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
