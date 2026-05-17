import { Card, CardContent } from "@/components/ui/card";
import { Shield, Lock, Eye, Database, Bell, UserCheck } from "lucide-react";

const sections = [
  {
    icon: Database,
    title: "Information We Collect",
    content: [
      "Personal identification information (Name, email address, phone number)",
      "Vehicle registration details for violation reports",
      "Location data when reporting violations",
      "Payment information for fine processing (encrypted and secure)",
      "Device and browser information for service optimization",
    ],
  },
  {
    icon: Eye,
    title: "How We Use Your Information",
    content: [
      "To process and manage traffic violation reports",
      "To facilitate online fine payments and generate receipts",
      "To communicate updates about your reports and violations",
      "To improve our services and user experience",
      "To comply with legal obligations and law enforcement requests",
    ],
  },
  {
    icon: Lock,
    title: "Data Security",
    content: [
      "All data is encrypted using industry-standard 256-bit SSL encryption",
      "Payment information is processed through PCI-DSS compliant gateways",
      "Regular security audits and vulnerability assessments",
      "Access to personal data is restricted to authorized personnel only",
      "Secure data centers with physical and digital security measures",
    ],
  },
  {
    icon: UserCheck,
    title: "Your Rights",
    content: [
      "Right to access your personal data held by us",
      "Right to request correction of inaccurate information",
      "Right to request deletion of your data (subject to legal requirements)",
      "Right to opt-out of marketing communications",
      "Right to lodge a complaint with data protection authorities",
    ],
  },
  {
    icon: Bell,
    title: "Third-Party Sharing",
    content: [
      "We share data with law enforcement agencies as required by law",
      "Payment processors for transaction handling (encrypted)",
      "Cloud service providers for data storage and processing",
      "We do NOT sell your personal information to third parties",
      "Any sharing is governed by strict data protection agreements",
    ],
  },
];

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">Privacy Policy</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground">
              Last updated: {new Date().toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>

          {/* Introduction */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <p className="text-muted-foreground leading-relaxed">
                TrafficGuard ("we", "our", or "us") is committed to protecting your privacy.
                This Privacy Policy explains how we collect, use, disclose, and safeguard your
                information when you use our traffic violation reporting and fine payment platform.
                Please read this policy carefully to understand our views and practices regarding
                your personal data.
              </p>
            </CardContent>
          </Card>

          {/* Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 gradient-hero rounded-xl flex items-center justify-center shrink-0">
                      <section.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                        {section.title}
                      </h2>
                      <ul className="space-y-2">
                        {section.content.map((item, itemIndex) => (
                          <li key={itemIndex} className="text-muted-foreground flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact */}
          <Card className="mt-8">
            <CardContent className="pt-6">
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                Contact Us
              </h2>
              <p className="text-muted-foreground">
                If you have any questions about this Privacy Policy or our data practices,
                please contact us at:
              </p>
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <p className="font-medium text-foreground">Data Protection Officer</p>
                <p className="text-muted-foreground">Email: privacy@trafficguard.gov</p>
                <p className="text-muted-foreground">Phone: 1800-XXX-XXXX</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
