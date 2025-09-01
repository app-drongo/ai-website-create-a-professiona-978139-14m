// Footer Component
// Generated: 2025-09-01T14:12:58.094Z
// Template: footer-c001
// Context: layout
// Position: layout.footer.0

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  Plane,
  Shield,
  Clock,
  Users
} from "lucide-react"

export default function Footer() {
  const footerSections = [
    {
      title: "Services",
      links: [
        { name: "Jet Charter", href: "#services" },
        { name: "Aircraft Management", href: "#services" },
        { name: "Pilot Services", href: "#services" },
        { name: "Flight Planning", href: "#services" },
        { name: "Maintenance", href: "#services" },
        { name: "Concierge Services", href: "#services" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About SkyElite", href: "#about" },
        { name: "Our Fleet", href: "#features" },
        { name: "Safety Standards", href: "#features" },
        { name: "Pilot Network", href: "#about" },
        { name: "Partnerships", href: "#about" },
        { name: "Contact Us", href: "#contact" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Flight Calculator", href: "#contact" },
        { name: "Destination Guide", href: "#services" },
        { name: "Safety Reports", href: "#features" },
        { name: "Client Portal", href: "#contact" },
        { name: "Weather Updates", href: "#services" },
        { name: "Support Center", href: "#contact" }
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Safety Compliance", href: "/safety" },
        { name: "Insurance Coverage", href: "/insurance" },
        { name: "Regulatory Info", href: "/regulatory" },
        { name: "Certifications", href: "/certifications" }
      ]
    }
  ]

  const socialLinks = [
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/skyeliteconsulting" },
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/skyeliteconsulting" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/skyeliteconsulting" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/skyeliteconsulting" }
  ]

  const features = [
    { icon: Shield, text: "Certified Safety Standards" },
    { icon: Clock, text: "24/7 Availability" },
    { icon: Users, text: "Expert Pilot Network" }
  ]

  return (
    <footer className="bg-secondary border-t border-border/50">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-3 mb-4">
                <div className="size-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Plane className="size-6 text-background rotate-45" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-xl text-background">SkyElite</span>
                  <span className="text-sm text-background/70">Consulting</span>
                </div>
              </Link>
              <p className="text-background/80 text-sm leading-relaxed mb-6">
                Premier jet rental consulting with professional pilot services. Experience luxury aviation 
                with our certified fleet and expert crew, ensuring safe and comfortable flights worldwide.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-accent flex-shrink-0" />
                <span className="text-background/80">contact@skyeliteconsulting.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-accent flex-shrink-0" />
                <span className="text-background/80">+1 (555) SKY-ELITE</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-accent flex-shrink-0" />
                <span className="text-background/80">Executive Airport Terminal, Suite 200</span>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-background">Why Choose SkyElite</h4>
              <div className="space-y-2">
                {features.map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <div key={index} className="flex items-center gap-3 text-sm">
                      <Icon className="size-4 text-accent flex-shrink-0" />
                      <span className="text-background/80">{feature.text}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-background">Flight Updates</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
                <Button size="sm" className="px-3 bg-accent hover:bg-accent/90 text-secondary">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-background/60">
                Get exclusive offers and flight updates. Unsubscribe anytime.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm text-background">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href={link.href}
                        className="text-sm text-background/70 hover:text-accent transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/30 bg-secondary/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-background/70">
              <span>© 2024 SkyElite Consulting. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Crafted with <Heart className="size-3 text-accent fill-current" /> for aviation excellence
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-background/70 mr-2">Follow us:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-background/10 hover:bg-accent/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-background/70 group-hover:text-accent transition-colors" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-border/20">
            <Link href="/sitemap" className="text-xs text-background/60 hover:text-accent transition-colors">
              Sitemap
            </Link>
            <Link href="/accessibility" className="text-xs text-background/60 hover:text-accent transition-colors">
              Accessibility
            </Link>
            <Link href="/cookies" className="text-xs text-background/60 hover:text-accent transition-colors">
              Cookie Settings
            </Link>
            <Link href="/emergency" className="text-xs text-background/60 hover:text-accent transition-colors">
              Emergency Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}