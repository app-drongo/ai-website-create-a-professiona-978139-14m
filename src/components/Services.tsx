// Services Component
// Generated: 2025-09-01T14:12:58.094Z
// Template: services-c002
// Context: Homepage
// Position: pages.0.sections.1

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowRight,
  CheckCircle2,
  Star,
  Plane,
  Users,
  Globe,
  Shield,
  Clock,
  MapPin,
  Calendar,
  Crown
} from "lucide-react"

export default function Services() {
  const services = [
    {
      id: "executive-charter",
      title: "Executive Charter Services",
      description: "Premium private jet charter for business executives",
      longDescription: "Our flagship executive charter service provides access to a world-class fleet of private aircraft with professional pilots. Perfect for time-sensitive business travel, client meetings, and corporate events requiring the highest level of luxury and efficiency.",
      icon: Crown,
      benefits: [
        "Light to heavy jet aircraft options",
        "Experienced commercial pilots",
        "Flexible scheduling and routing",
        "In-flight business amenities"
      ],
      pricing: "Starting at $3,500/hour",
      timeline: "2-hour minimum notice",
      featured: true,
      badge: "Most Popular"
    },
    {
      id: "corporate-consulting",
      title: "Corporate Travel Consulting",
      description: "Strategic aviation solutions for enterprise clients",
      longDescription: "Comprehensive travel consulting services designed for corporations seeking to optimize their aviation needs. We analyze travel patterns, recommend cost-effective solutions, and manage complex multi-destination itineraries.",
      icon: Users,
      benefits: [
        "Travel pattern analysis",
        "Cost optimization strategies",
        "Preferred vendor agreements",
        "24/7 travel support team"
      ],
      pricing: "Custom enterprise pricing",
      timeline: "Ongoing partnership"
    },
    {
      id: "international-flights",
      title: "International Charter Flights",
      description: "Global private aviation with customs coordination",
      longDescription: "Seamless international private jet travel with full customs and immigration support. Our experienced team handles all regulatory requirements, permits, and ground services for smooth international business travel.",
      icon: Globe,
      benefits: [
        "Worldwide destination access",
        "Customs and immigration support",
        "International permits handled",
        "Multi-country itinerary planning"
      ],
      pricing: "Quote based on routing",
      timeline: "24-48 hours advance notice"
    },
    {
      id: "pilot-services",
      title: "Professional Pilot Services",
      description: "Certified pilots for aircraft management and charter",
      longDescription: "Access our network of highly qualified, type-rated pilots for aircraft management, charter operations, and pilot-in-command services. All pilots undergo rigorous training and maintain the highest safety standards.",
      icon: Shield,
      benefits: [
        "ATP-certified professional pilots",
        "Type-rated for multiple aircraft",
        "Ongoing safety training programs",
        "Insurance and liability coverage"
      ],
      pricing: "Day rates from $800",
      timeline: "Subject to pilot availability",
      badge: "Safety First"
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Aviation Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Luxury Aviation Solutions
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Tailored for Executives
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Comprehensive private aviation services designed for high-net-worth professionals and corporate executives seeking premium travel experiences
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon
            
            return (
              <div key={service.id}>
                <div className={`
                  group relative overflow-hidden rounded-2xl
                  ${service.featured 
                    ? 'border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent p-8' 
                    : 'border border-border/50 p-8 hover:border-primary/20 transition-colors duration-300'
                  }
                `}>
                  {/* Service Content */}
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className={`
                        size-14 rounded-xl flex items-center justify-center
                        ${service.featured 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-primary/10 text-primary'
                        }
                      `}>
                        <Icon className="size-7" />
                      </div>
                    </div>
                    
                    {/* Main Content */}
                    <div className="flex-grow space-y-4">
                      {/* Title and Badges */}
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold">
                          {service.title}
                        </h3>
                        {service.badge && (
                          <Badge variant={service.featured ? "default" : "secondary"}>
                            {service.badge}
                          </Badge>
                        )}
                        {service.featured && (
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="size-4 fill-accent text-accent" />
                            ))}
                          </div>
                        )}
                      </div>
                      
                      {/* Descriptions */}
                      <p className="text-lg text-muted-foreground">
                        {service.description}
                      </p>
                      
                      {service.longDescription && (
                        <p className="text-muted-foreground">
                          {service.longDescription}
                        </p>
                      )}
                      
                      {/* Benefits Grid */}
                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="size-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {benefit}
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Pricing and Timeline */}
                      <div className="flex flex-wrap gap-6 pt-4">
                        {service.pricing && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Pricing:</span>
                            <span className="text-sm font-semibold">
                              {service.pricing}
                            </span>
                          </div>
                        )}
                        {service.timeline && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Availability:</span>
                            <span className="text-sm font-semibold">
                              {service.timeline}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      {/* CTA Button */}
                      <div className="pt-4">
                        <Button 
                          variant={service.featured ? "default" : "outline"}
                          className="group/btn"
                        >
                          Request Quote
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Separator between items */}
                {index < services.length - 1 && (
                  <Separator className="my-8" />
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-muted/50 text-center">
          <h3 className="text-2xl font-semibold mb-3">Ready to Experience Luxury Aviation?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Contact our aviation specialists to discuss your travel requirements and receive a personalized charter quote.
          </p>
          <Button size="lg">
            Schedule Consultation
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}