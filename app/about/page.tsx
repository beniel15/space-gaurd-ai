"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Satellite, ArrowLeft, Shield, Zap, Globe, Users, Award, Target, Mail, Phone, MapPin, Send } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"

export default function AboutPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  return (
    <div className="min-h-screen space-gradient stars-bg relative overflow-hidden">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass-nav sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="relative">
              <Satellite className="h-8 w-8 text-primary glow-primary" />
              <div className="absolute inset-0 orbital-ring w-8 h-8"></div>
            </div>
            <span className="text-xl font-bold text-gradient">SpaceGuard AI</span>
          </motion.div>
          <Button variant="outline" className="glass-card hover-lift" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </motion.nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="secondary" className="mb-6 glass-card glow-accent">
              <Zap className="h-4 w-4 mr-2" />
              About SpaceGuard AI
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">
              Protecting Space Assets with AI
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We're pioneering the future of space safety through advanced artificial intelligence and real-time debris
              monitoring systems. Join us in securing the next frontier.
            </p>
          </motion.div>

          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="mb-12 glass-card hover-lift border-primary/20">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10">
                  <Target className="h-10 w-10 text-primary glow-primary" />
                </div>
                <CardTitle className="text-2xl text-gradient">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg text-center max-w-3xl mx-auto">
                  SpaceGuard AI is dedicated to ensuring the safety and sustainability of space operations through
                  cutting-edge artificial intelligence. We provide real-time space debris tracking, collision risk
                  assessment, and predictive analytics to protect valuable space assets and enable the continued
                  exploration and utilization of space.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Key Features */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card hover-lift border-primary/20 h-full">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10">
                    <Shield className="h-10 w-10 text-primary glow-primary" />
                  </div>
                  <CardTitle className="text-xl text-gradient">Advanced AI Protection</CardTitle>
                  <CardDescription className="text-base">
                    Machine learning algorithms trained on decades of orbital data
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                      Real-time threat detection
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                      Predictive collision modeling
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                      Automated risk assessment
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                      99.8% accuracy rate
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card hover-lift border-primary/20 h-full">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10">
                    <Globe className="h-10 w-10 text-primary glow-primary" />
                  </div>
                  <CardTitle className="text-xl text-gradient">Global Coverage</CardTitle>
                  <CardDescription className="text-base">
                    Comprehensive monitoring of Earth's orbital environment
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                      34,000+ tracked objects
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                      24/7 continuous monitoring
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                      Multi-altitude coverage
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                      International data integration
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="mb-12 glass-card hover-lift border-primary/20">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10">
                  <Award className="h-10 w-10 text-primary glow-primary" />
                </div>
                <CardTitle className="text-2xl text-gradient">By the Numbers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-3xl font-bold text-gradient mb-2">34,000+</div>
                    <div className="text-sm text-muted-foreground">Objects Tracked</div>
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0.8 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-3xl font-bold text-gradient mb-2">150+</div>
                    <div className="text-sm text-muted-foreground">Space Agencies</div>
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0.8 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-3xl font-bold text-gradient mb-2">99.8%</div>
                    <div className="text-sm text-muted-foreground">Accuracy Rate</div>
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0.8 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-3xl font-bold text-gradient mb-2">24/7</div>
                    <div className="text-sm text-muted-foreground">Monitoring</div>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <Card className="glass-card hover-lift border-primary/20">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10">
                  <Mail className="h-10 w-10 text-primary glow-primary" />
                </div>
                <CardTitle className="text-2xl text-gradient">Get in Touch</CardTitle>
                <CardDescription className="text-base">
                  Ready to secure your space operations? Contact our team of experts.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium">Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="glass-card border-primary/20 focus:border-primary focus:glow-primary"
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="glass-card border-primary/20 focus:border-primary focus:glow-primary"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-sm font-medium">Subject</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="glass-card border-primary/20 focus:border-primary focus:glow-primary"
                      placeholder="What can we help you with?"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium">Message</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="glass-card border-primary/20 focus:border-primary focus:glow-primary min-h-[120px]"
                      placeholder="Tell us about your space safety needs..."
                    />
                  </div>
                  <Button type="submit" className="w-full glow-primary hover-lift text-lg py-6">
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Team */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <Card className="glass-card hover-lift border-primary/20">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10">
                  <Users className="h-10 w-10 text-primary glow-primary" />
                </div>
                <CardTitle className="text-2xl text-gradient">Our Team</CardTitle>
                <CardDescription className="text-base">
                  World-class experts in space technology and artificial intelligence
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-8">
                  <motion.div 
                    className="text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 glow-primary">
                      <Users className="h-10 w-10 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-2 text-lg">Dr. Sarah Chen</h4>
                    <p className="text-sm text-muted-foreground mb-3">Chief Technology Officer</p>
                    <p className="text-xs text-muted-foreground">Former NASA JPL, 15+ years in orbital mechanics</p>
                  </motion.div>

                  <motion.div 
                    className="text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 glow-primary">
                      <Users className="h-10 w-10 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-2 text-lg">Dr. Michael Rodriguez</h4>
                    <p className="text-sm text-muted-foreground mb-3">Head of AI Research</p>
                    <p className="text-xs text-muted-foreground">MIT PhD, machine learning pioneer</p>
                  </motion.div>

                  <motion.div 
                    className="text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 glow-primary">
                      <Users className="h-10 w-10 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-2 text-lg">Dr. Elena Kowalski</h4>
                    <p className="text-sm text-muted-foreground mb-3">Director of Operations</p>
                    <p className="text-xs text-muted-foreground">ESA veteran, space debris expert</p>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Partners */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="glass-card hover-lift border-primary/20">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10">
                  <Globe className="h-10 w-10 text-primary glow-primary" />
                </div>
                <CardTitle className="text-2xl text-gradient">Trusted Partners</CardTitle>
                <CardDescription className="text-base">
                  Working with leading space agencies and organizations worldwide
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <motion.div 
                    className="p-6 glass-card rounded-lg border-primary/20 hover-lift text-center"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="font-semibold text-base mb-1">NASA</div>
                    <div className="text-sm text-muted-foreground">United States</div>
                  </motion.div>
                  <motion.div 
                    className="p-6 glass-card rounded-lg border-primary/20 hover-lift text-center"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="font-semibold text-base mb-1">ESA</div>
                    <div className="text-sm text-muted-foreground">Europe</div>
                  </motion.div>
                  <motion.div 
                    className="p-6 glass-card rounded-lg border-primary/20 hover-lift text-center"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="font-semibold text-base mb-1">JAXA</div>
                    <div className="text-sm text-muted-foreground">Japan</div>
                  </motion.div>
                  <motion.div 
                    className="p-6 glass-card rounded-lg border-primary/20 hover-lift text-center"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="font-semibold text-base mb-1">SpaceX</div>
                    <div className="text-sm text-muted-foreground">Commercial</div>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
