import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle, FileText, CreditCard, AlertTriangle, Shield, Users } from "lucide-react";

const faqCategories = [
  {
    icon: FileText,
    title: "Reporting Violations",
    faqs: [
      {
        question: "How do I report a traffic violation?",
        answer: "To report a violation, click on 'Report Violation' from the main menu. Fill in the vehicle details, violation type, location, and upload photo evidence. Submit the form and you'll receive a reference ID for tracking.",
      },
      {
        question: "What information do I need to report a violation?",
        answer: "You'll need the vehicle registration number, type of violation, exact location and time, photo or video evidence, and your contact details for verification purposes.",
      },
      {
        question: "Is my identity protected when I report a violation?",
        answer: "Yes, reporter information is kept confidential and not shared with the violator. Only authorized personnel have access to reporter details for verification purposes.",
      },
      {
        question: "What happens after I submit a report?",
        answer: "Your report is reviewed by our verification team. If validated, a challan is issued to the vehicle owner. You can track the status using your reference ID.",
      },
    ],
  },
  {
    icon: CreditCard,
    title: "Payments & Fines",
    faqs: [
      {
        question: "How can I pay my traffic fine online?",
        answer: "Go to 'Pay Fine' section, enter your violation ID or vehicle number, review the fine details, select payment method (Card, UPI, Net Banking, or Wallet), and complete the payment. You'll receive a digital receipt.",
      },
      {
        question: "What payment methods are accepted?",
        answer: "We accept Credit/Debit Cards (Visa, Mastercard, RuPay), UPI (Google Pay, PhonePe, Paytm), Net Banking from all major banks, and Digital Wallets.",
      },
      {
        question: "Is there a late payment penalty?",
        answer: "Yes, fines not paid within 60 days may attract additional penalties. Pay early to avoid extra charges. Check your violation details for the due date.",
      },
      {
        question: "Can I get a refund if I paid for a wrong violation?",
        answer: "Refunds are processed on a case-by-case basis. Contact our support team with your transaction ID and violation details. Refunds may take 7-14 business days.",
      },
    ],
  },
  {
    icon: AlertTriangle,
    title: "Violations & Challans",
    faqs: [
      {
        question: "How do I check if I have any pending violations?",
        answer: "Visit 'Check Violations' page and enter your vehicle registration number. You'll see all pending and past violations associated with your vehicle.",
      },
      {
        question: "How do I contest a violation I believe is incorrect?",
        answer: "You can contest violations at the local traffic court within 30 days of the challan date. Gather evidence and submit a formal appeal. The platform does not handle disputes directly.",
      },
      {
        question: "Why was I issued a violation?",
        answer: "Violations are issued based on reports from citizens or traffic cameras. Each violation includes details about the type, location, date, and evidence. Review your violation details in the 'Check Violations' section.",
      },
    ],
  },
  {
    icon: Shield,
    title: "Account & Security",
    faqs: [
      {
        question: "How do I create an account?",
        answer: "Click on 'Login' and then 'Sign Up'. Enter your name, email, and password. You can also sign up using your Google account for faster registration.",
      },
      {
        question: "Is my payment information secure?",
        answer: "Absolutely. All payments are processed through PCI-DSS compliant payment gateways with 256-bit SSL encryption. We never store your complete card details.",
      },
      {
        question: "I forgot my password. How do I reset it?",
        answer: "Click on 'Forgot Password' on the login page. Enter your registered email address and follow the instructions sent to reset your password.",
      },
    ],
  },
  {
    icon: Users,
    title: "General Questions",
    faqs: [
      {
        question: "Is this platform official?",
        answer: "Yes, TrafficGuard is an official platform developed in partnership with traffic control authorities to streamline violation reporting and fine collection.",
      },
      {
        question: "Which cities are covered?",
        answer: "We currently operate in major cities across India. Check our About page for the complete list of covered cities. We're continuously expanding our coverage.",
      },
      {
        question: "How can I contact support?",
        answer: "You can reach us via email at support@trafficguard.gov, call our toll-free number 1800-XXX-XXXX, or use the Contact Us form on our website.",
      },
    ],
  },
];

const FAQ = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <HelpCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Help Center</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-muted-foreground text-lg">
              Find answers to common questions about reporting violations, paying fines,
              and using the TrafficGuard platform.
            </p>
          </div>

          {/* FAQ Categories */}
          <div className="max-w-4xl mx-auto space-y-8">
            {faqCategories.map((category, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="font-display flex items-center gap-3">
                    <div className="w-10 h-10 gradient-hero rounded-xl flex items-center justify-center">
                      <category.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem key={faqIndex} value={`item-${index}-${faqIndex}`}>
                        <AccordionTrigger className="text-left">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Still Need Help */}
          <div className="max-w-4xl mx-auto mt-12">
            <Card className="gradient-hero text-primary-foreground">
              <CardContent className="pt-8 pb-8 text-center">
                <h2 className="font-display text-2xl font-bold mb-3">Still Have Questions?</h2>
                <p className="mb-6 opacity-90">
                  Can't find what you're looking for? Our support team is here to help.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                >
                  Contact Support
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FAQ;
