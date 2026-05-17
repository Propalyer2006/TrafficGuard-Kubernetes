import { Card, CardContent } from "@/components/ui/card";
import { FileText, CheckCircle, AlertTriangle, Scale, Ban, RefreshCw } from "lucide-react";

const sections = [
  {
    icon: CheckCircle,
    title: "Acceptance of Terms",
    content: `By accessing or using the TrafficGuard platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services. We reserve the right to modify these terms at any time, and your continued use of the platform constitutes acceptance of any changes.`,
  },
  {
    icon: FileText,
    title: "Use of Services",
    content: `Our platform allows you to report traffic violations, check violation status, and pay fines online. You must provide accurate and truthful information when using our services. False reports may result in legal action. You are responsible for maintaining the confidentiality of your account credentials.`,
  },
  {
    icon: AlertTriangle,
    title: "Violation Reporting Guidelines",
    content: `When reporting violations: Only report genuine traffic violations you have witnessed. Provide accurate vehicle information, location, and evidence. Do not submit false or malicious reports. Understand that all reports are subject to verification. Anonymous reports may not be accepted for certain violation types.`,
  },
  {
    icon: Scale,
    title: "Payment Terms",
    content: `All fine payments are final and non-refundable unless determined otherwise by authorities. Payments must be made within the stipulated timeframe to avoid additional penalties. We accept various payment methods including cards, UPI, net banking, and wallets. Failed payments will not be processed, and you should retry or contact support.`,
  },
  {
    icon: Ban,
    title: "Prohibited Activities",
    content: `You agree not to: Submit false or misleading violation reports. Attempt to hack, disrupt, or compromise the platform. Use automated systems to access the service. Impersonate others or provide false identity information. Use the platform for any illegal purposes. Share your account credentials with others.`,
  },
  {
    icon: RefreshCw,
    title: "Dispute Resolution",
    content: `If you believe a violation was incorrectly issued, you may contest it through proper legal channels within 30 days. The platform facilitates reporting and payment but does not adjudicate disputes. All disputes are subject to the jurisdiction of local traffic courts. Evidence submitted through our platform may be used in legal proceedings.`,
  },
];

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <FileText className="w-4 h-4" />
              <span className="text-sm font-medium">Legal</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Terms of Service
            </h1>
            <p className="text-muted-foreground">
              Last updated: {new Date().toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>

          {/* Introduction */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <p className="text-muted-foreground leading-relaxed">
                Welcome to TrafficGuard. These Terms of Service ("Terms") govern your use of our
                traffic violation reporting and fine payment platform. By using our services,
                you acknowledge that you have read, understood, and agree to be bound by these Terms.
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
                      <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                        {index + 1}. {section.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {section.content}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Liability */}
          <Card className="mt-8">
            <CardContent className="pt-6">
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                Limitation of Liability
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                TrafficGuard is provided "as is" without warranties of any kind. We are not liable
                for any indirect, incidental, or consequential damages arising from your use of
                the platform. Our liability is limited to the amount paid for services, if any.
                We are not responsible for decisions made by traffic authorities based on reports
                submitted through our platform.
              </p>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="mt-8">
            <CardContent className="pt-6">
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                Contact Information
              </h2>
              <p className="text-muted-foreground">
                For questions about these Terms of Service, please contact:
              </p>
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <p className="font-medium text-foreground">Legal Department</p>
                <p className="text-muted-foreground">Email: legal@trafficguard.gov</p>
                <p className="text-muted-foreground">Phone: 1800-XXX-XXXX</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default TermsOfService;
