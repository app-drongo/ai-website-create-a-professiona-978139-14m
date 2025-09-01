// Features Component
// Generated: 2025-09-01T14:12:58.095Z
// Template: features-c001
// Context: Homepage
// Position: pages.0.sections.2

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Plane, 
  Shield, 
  Clock, 
  Globe, 
  Star, 
  Users,
  MapPin,
  Headphones,
  Award
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Plane,
      title: "Premium Fleet",
      description: "Access to luxury jets including Citation, Gulfstream, and Bombardier aircraft with professional pilots.",
      badge: "Aircraft"
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "All aircraft undergo rigorous maintenance checks and our pilots are certified with thousands of flight hours.",
      badge: "Safety"
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Book flights anytime with our round-the-clock concierge service and rapid deployment capability.",
      badge: "Service"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Fly anywhere in the world with our extensive network of partner airports and international clearances.",
      badge: "Coverage"
    },
    {
      icon: Star,
      title: "Luxury Experience",
      description: "Premium amenities, gourmet catering, and personalized service tailored to executive preferences.",
      badge: "Luxury"
    },
    {
      icon: Users,
      title: "Expert Pilots",
      description: "Highly trained commercial pilots with extensive experience in business aviation and safety protocols.",
      badge: "Crew"
    },
    {
      icon: MapPin,
      title: "Custom Routes",
      description: "Direct flights to your destination with flexible scheduling and route optimization for efficiency.",
      badge: "Flexibility"
    },
    {
      icon: Headphones,
      title: "Concierge Support",
      description: "Dedicated flight coordinators handle all details from ground transportation to in-flight preferences.",
      badge: "Support"
    },
    {
      icon: Award,
      title: "Industry Leading",
      description: "Award-winning service with the highest safety ratings and customer satisfaction in private aviation.",
      badge: "Excellence"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Our Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Elevate Your Business Travel
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              With Premium Aviation
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Experience unparalleled luxury and efficiency with our comprehensive private jet 
            charter services designed for discerning executives and business professionals.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to experience luxury aviation?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Request Charter Quote
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              View Aircraft Fleet
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}