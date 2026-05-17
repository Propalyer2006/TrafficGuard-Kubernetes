import { Card, CardContent, CardTitle, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  BookOpen,
  AlertTriangle,
  Shield,
  Car,
  Users,
  TrafficCone,
  CircleDot,
  ArrowRight,
  Ban,
  Gauge,
  Phone,
  Wine,
  HeartPulse
} from "lucide-react";

const trafficSigns = [
  { icon: Ban, name: "No Entry", description: "Vehicles are not allowed to enter", color: "destructive" },
  { icon: CircleDot, name: "Stop", description: "Mandatory stop before proceeding", color: "destructive" },
  { icon: ArrowRight, name: "One Way", description: "Traffic flows in one direction only", color: "primary" },
  { icon: Gauge, name: "Speed Limit", description: "Maximum speed allowed on the road", color: "warning" },
];

const violationsData = [
  {
    category: "Signal Violations",
    icon: TrafficCone,
    violations: [
      { name: "Red Light Jumping", fine: "₹1,000 - ₹5,000", points: 4 },
      { name: "Ignoring Stop Sign", fine: "₹500 - ₹1,500", points: 3 },
      { name: "Not following traffic signals", fine: "₹500 - ₹2,000", points: 3 },
    ]
  },
  {
    category: "Speed Violations",
    icon: Gauge,
    violations: [
      { name: "Over Speeding (10-20 km/h above)", fine: "₹1,000 - ₹2,000", points: 3 },
      { name: "Over Speeding (20-40 km/h above)", fine: "₹2,000 - ₹4,000", points: 4 },
      { name: "Reckless Driving", fine: "₹1,000 - ₹5,000", points: 4 },
    ]
  },
  {
    category: "Safety Violations",
    icon: Shield,
    violations: [
      { name: "Driving without Helmet", fine: "₹1,000", points: 2 },
      { name: "Driving without Seatbelt", fine: "₹1,000", points: 2 },
      { name: "Using Mobile while Driving", fine: "₹1,500 - ₹5,000", points: 4 },
    ]
  },
  {
    category: "DUI Violations",
    icon: Wine,
    violations: [
      { name: "Drunk Driving (First Offense)", fine: "₹10,000", points: 6 },
      { name: "Drunk Driving (Repeat)", fine: "₹15,000 + Imprisonment", points: 6 },
      { name: "Refusing Breathalyzer Test", fine: "₹10,000", points: 6 },
    ]
  },
];

const safetyTips = [
  {
    icon: Shield,
    title: "Always Wear Safety Gear",
    description: "Helmets reduce the risk of head injury by 69% and death by 42%. Seatbelts reduce fatal injury risk by 45%.",
  },
  {
    icon: Phone,
    title: "Avoid Distractions",
    description: "Texting while driving makes you 23 times more likely to crash. Keep your phone away while driving.",
  },
  {
    icon: Gauge,
    title: "Follow Speed Limits",
    description: "Speed limits are set based on road conditions. Every 1% increase in speed increases crash risk by 4%.",
  },
  {
    icon: HeartPulse,
    title: "Take Breaks on Long Drives",
    description: "Drowsy driving causes 100,000+ crashes annually. Take a 15-minute break every 2 hours.",
  },
  {
    icon: Users,
    title: "Yield to Pedestrians",
    description: "Pedestrians have the right of way at crosswalks. Always slow down in school zones.",
  },
  {
    icon: Car,
    title: "Maintain Safe Distance",
    description: "Follow the 3-second rule. Increase distance in bad weather or heavy traffic.",
  },
];

const TrafficRules = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <BookOpen className="w-4 h-4" />
              <span className="text-sm font-medium">Educational Resources</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              Traffic Rules & Safety Guide
            </h1>
            <p className="text-muted-foreground text-lg">
              Learn about traffic rules, violations, fines, and road safety to become a responsible driver.
            </p>
          </div>

          {/* Traffic Signs Section */}
          <section className="mb-16">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <TrafficCone className="w-6 h-6 text-primary" />
              Common Traffic Signs
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {trafficSigns.map((sign, index) => (
                <Card key={index} className="text-center hover:shadow-card-hover transition-shadow">
                  <CardContent className="pt-6">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${sign.color === 'destructive' ? 'bg-destructive/20' :
                        sign.color === 'warning' ? 'bg-warning/20' : 'bg-primary/20'
                      }`}>
                      <sign.icon className={`w-8 h-8 ${sign.color === 'destructive' ? 'text-destructive' :
                          sign.color === 'warning' ? 'text-warning' : 'text-primary'
                        }`} />
                    </div>
                    <h3 className="font-display font-semibold text-foreground mb-1">{sign.name}</h3>
                    <p className="text-sm text-muted-foreground">{sign.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Violations & Fines Section */}
          <section className="mb-16">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-destructive" />
              Traffic Violations & Fines
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {violationsData.map((category, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="font-display flex items-center gap-2">
                      <category.icon className="w-5 h-5 text-primary" />
                      {category.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {category.violations.map((violation, vIndex) => (
                        <div key={vIndex} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div>
                            <p className="font-medium text-foreground">{violation.name}</p>
                            <p className="text-sm text-muted-foreground">Penalty Points: {violation.points}</p>
                          </div>
                          <Badge variant="destructive" className="bg-destructive/10 text-destructive border-0">
                            {violation.fine}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Safety Tips Section */}
          <section className="mb-16">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <HeartPulse className="w-6 h-6 text-success" />
              Road Safety Tips
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {safetyTips.map((tip, index) => (
                <Card key={index} className="hover:shadow-card-hover transition-shadow">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 bg-success/20 rounded-xl flex items-center justify-center mb-4">
                      <tip.icon className="w-6 h-6 text-success" />
                    </div>
                    <h3 className="font-display font-semibold text-foreground mb-2">{tip.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{tip.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* FAQ Section */}
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-secondary" />
              Frequently Asked Questions
            </h2>
            <Card>
              <CardContent className="pt-6">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>What documents should I always carry while driving?</AccordionTrigger>
                    <AccordionContent>
                      You should always carry: Valid Driving License, Vehicle Registration Certificate (RC),
                      Insurance Certificate, Pollution Under Control (PUC) Certificate, and any applicable
                      permit documents.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>What is the legal blood alcohol limit for driving?</AccordionTrigger>
                    <AccordionContent>
                      In India, the legal blood alcohol concentration (BAC) limit is 0.03% or 30mg of alcohol
                      per 100ml of blood. Exceeding this limit is considered drunk driving and is punishable by law.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>How do I contest a traffic violation?</AccordionTrigger>
                    <AccordionContent>
                      You can contest a traffic violation by filing an appeal at the local traffic court within
                      30 days of receiving the challan. Bring all relevant evidence and documentation to support
                      your case.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                    <AccordionTrigger>What are the speed limits in different zones?</AccordionTrigger>
                    <AccordionContent>
                      General speed limits: City roads - 50 km/h, Highways - 80-100 km/h, Expressways - 100-120 km/h,
                      School zones - 25 km/h, Residential areas - 30 km/h. Always check local signage for specific limits.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-5">
                    <AccordionTrigger>What should I do after a road accident?</AccordionTrigger>
                    <AccordionContent>
                      1. Ensure safety and move to a safe location if possible. 2. Call emergency services (100/112).
                      3. Provide first aid if trained. 4. Document the scene with photos. 5. Exchange information with
                      other parties. 6. File a police report within 24 hours. 7. Notify your insurance company.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
    </div>
  );
};

export default TrafficRules;
