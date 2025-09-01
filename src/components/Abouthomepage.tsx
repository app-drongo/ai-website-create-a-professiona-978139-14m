// Abouthomepage Component
// Generated: 2025-09-01T14:12:58.095Z
// Template: about-c001
// Context: Homepage
// Position: pages.0.sections.3

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Plane, 
  Shield, 
  Award, 
  Clock,
  ArrowRight,
  Quote,
  Star,
  Users,
  MapPin,
  Crown
} from "lucide-react"

export default function Abouthomepage() {
  const values = [
    {
      icon: Crown,
      title: "Luxury Excellence",
      description: "We deliver unparalleled luxury experiences with meticulous attention to every detail, ensuring your journey exceeds expectations."
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Our rigorous safety standards and certified pilots ensure the highest level of security for every flight, giving you complete peace of mind."
    },
    {
      icon: Clock,
      title: "Time Precision",
      description: "We understand that time is your most valuable asset. Our commitment to punctuality ensures you arrive exactly when you need to."
    },
    {
      icon: Users,
      title: "Personalized Service",
      description: "Every client receives bespoke service tailored to their unique preferences, from flight planning to in-flight amenities."
    }
  ]

  const stats = [
    { value: "2015", label: "Established", icon: Award },
    { value: "500+", label: "Elite Clients", icon: Users },
    { value: "99.8%", label: "On-Time Rate", icon: Clock },
    { value: "50+", label: "Global Destinations", icon: MapPin }
  ]

  const team = [
    {
      name: "Alexander Sterling",
      role: "CEO & Founder",
      image: "AS",
      bio: "Former aviation executive with 20+ years in luxury travel and private aviation."
    },
    {
      name: "Captain Maria Rodriguez",
      role: "Chief Pilot",
      image: "MR",
      bio: "15,000+ flight hours. Former commercial airline captain with impeccable safety record."
    },
    {
      name: "James Wellington",
      role: "Director of Client Relations",
      image: "JW",
      bio: "Luxury hospitality expert ensuring every client experience exceeds expectations."
    },
    {
      name: "Dr. Sarah Chen",
      role: "VP of Operations",
      image: "SC",
      bio: "Aviation operations specialist with expertise in fleet management and logistics."
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About SkyElite Consulting
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Redefining Luxury in
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Private Aviation
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We are the premier private jet charter service, delivering unmatched luxury, safety, 
            and personalized experiences to discerning business executives and high-net-worth individuals.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Heritage</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2015 by aviation industry veterans, SkyElite Consulting emerged from a vision 
                to transform private jet charter into an art form of luxury and precision.
              </p>
              <p>
                We recognized that successful executives and entrepreneurs needed more than just transportation—
                they required a seamless extension of their business operations, delivered with uncompromising 
                luxury and reliability.
              </p>
              <p>
                Today, we proudly serve over 500 elite clients worldwide, maintaining our position as the 
                most trusted name in luxury private aviation and business consulting services.
              </p>
            </div>
            <Button className="group">
              Discover Our Fleet
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          
          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Excellence is not a destination, but a journey we embark on with every flight."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- Alexander Sterling, CEO</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center border-border/50 hover:border-primary/20 transition-colors">
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Commitment</h3>
            <p className="text-muted-foreground">
              The unwavering principles that define our service excellence and guide every client interaction.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Leadership Excellence</h3>
            <p className="text-muted-foreground">
              Meet the distinguished professionals who ensure every aspect of your journey reflects our commitment to excellence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="outline" className="group">
              Meet Our Full Team
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "SkyElite Consulting has redefined what I expect from private aviation. Their attention to detail, 
                punctuality, and luxury service makes every business trip a seamless extension of my office."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  RH
                </div>
                <div className="text-left">
                  <div className="font-semibold">Robert Harrison</div>
                  <div className="text-sm text-muted-foreground">CEO, Harrison Industries</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}