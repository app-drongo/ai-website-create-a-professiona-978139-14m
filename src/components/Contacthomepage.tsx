// Contacthomepage Component
// Generated: 2025-09-01T14:12:58.095Z
// Template: contact-c001
// Context: Homepage
// Position: pages.0.sections.8

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  MessageSquare,
  Plane,
  Shield,
  Calendar
} from "lucide-react"

export default function Contacthomepage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    flightType: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Charter inquiry submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const contactMethods = [
    {
      icon: Phone,
      title: "Charter Hotline",
      description: "Immediate flight booking assistance",
      contact: "+1 (800) SKYJET-1",
      action: "Call Charter Team"
    },
    {
      icon: Mail,
      title: "Charter Inquiries",
      description: "Detailed flight planning & quotes",
      contact: "charter@skyelite.com",
      action: "Send Flight Request"
    },
    {
      icon: MessageSquare,
      title: "Concierge Support",
      description: "24/7 premium client assistance",
      contact: "Available Worldwide",
      action: "Connect Now"
    }
  ]

  const offices = [
    {
      city: "New York - Teterboro",
      address: "Executive Terminal, Teterboro Airport",
      timezone: "EST - Primary Hub"
    },
    {
      city: "Los Angeles - Van Nuys",
      address: "Atlantic Aviation, Van Nuys Airport",
      timezone: "PST - West Coast Hub"
    },
    {
      city: "Miami - Opa Locka",
      address: "Signature Flight Support, Opa Locka Executive",
      timezone: "EST - Caribbean Gateway"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-secondary/5 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-accent/30 text-accent">
            <Plane className="size-3 mr-2" />
            Charter Consultation
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Elevate Your
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Travel Experience?
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Connect with our aviation experts to plan your next private jet charter. 
            From executive travel to luxury leisure flights, we're here to exceed your expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Charter Inquiry Form */}
          <Card className="border-border/50 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
              <CardTitle className="text-2xl flex items-center gap-2">
                <Calendar className="size-6 text-primary" />
                Request Charter Quote
              </CardTitle>
              <CardDescription>
                Share your travel requirements and receive a personalized charter proposal within 2 hours.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Executive Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="executive@company.com"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-2">
                      Company/Organization
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Fortune 500 Company"
                    />
                  </div>
                  <div>
                    <label htmlFor="flightType" className="block text-sm font-medium mb-2">
                      Flight Type *
                    </label>
                    <select
                      id="flightType"
                      name="flightType"
                      value={formData.flightType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    >
                      <option value="">Select Flight Type</option>
                      <option value="business">Executive Business Travel</option>
                      <option value="leisure">Luxury Leisure Travel</option>
                      <option value="group">Corporate Group Charter</option>
                      <option value="emergency">Emergency/Medical Transport</option>
                      <option value="cargo">Cargo & Freight</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Flight Details & Requirements *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                    placeholder="Please include: departure/arrival cities, preferred dates, number of passengers, aircraft preferences, and any special requirements..."
                  />
                </div>

                <Button type="submit" className="w-full text-base py-6 group bg-primary hover:bg-primary/90">
                  Request Charter Quote
                  <Send className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </Button>
                
                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to receive charter proposals and aviation consulting services from SkyElite Consulting.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Quick Contact Methods */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Shield className="size-5 text-primary" />
                Premium Aviation Support
              </h3>
              <div className="grid gap-4">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon
                  return (
                    <Card key={index} className="border-border/50 hover:border-primary/30 transition-all duration-300 cursor-pointer group hover:shadow-lg">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Icon className="size-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1 text-foreground">{method.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2">{method.description}</p>
                            <p className="font-medium text-primary">{method.contact}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            {/* Aviation Hubs */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <MapPin className="size-5 text-primary" />
                Aviation Hubs & Terminals
              </h3>
              <div className="space-y-3">
                {offices.map((office, index) => (
                  <div key={index} className="p-4 border border-border/50 rounded-lg hover:border-primary/20 transition-colors">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-foreground">{office.city}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{office.address}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs bg-accent/10 text-accent border-accent/20">
                        {office.timezone}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Operations Schedule */}
            <Card className="border-border/50 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Clock className="size-5 text-primary" />
                  Flight Operations
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Charter Bookings</span>
                    <span className="font-medium">24/7 Availability</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Flight Planning</span>
                    <span className="font-medium">24/7 Operations</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Concierge Services</span>
                    <span className="font-medium">Always Available</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Ground Support</span>
                    <span className="font-medium">Worldwide Network</span>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20">
                  <p className="text-sm font-medium flex items-center gap-2 text-primary">
                    <Plane className="size-4" />
                    Emergency charter services available with 2-hour notice worldwide
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}