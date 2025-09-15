"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Satellite, Shield, Globe, ArrowRight, Zap, Target, Activity, Users, Clock, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

// Animated counter component with real-time updates
function AnimatedCounter({ end, duration = 2000, realTime = false }: { end: number; duration?: number; realTime?: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!realTime) {
      // Initial animation
      let startTime: number
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / duration, 1)
        setCount(Math.floor(progress * end))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    } else {
      // Real-time updates
      const interval = setInterval(() => {
        setCount(prev => {
          const variation = Math.floor(Math.random() * 10) - 5
          const newCount = prev + variation
          return Math.max(0, Math.min(end * 1.1, newCount))
        })
      }, 3000)
      
      return () => clearInterval(interval)
    }
  }, [end, duration, realTime])

  return <span>{count.toLocaleString()}</span>
}

// Real-time status indicator
function RealTimeIndicator() {
  const [isOnline, setIsOnline] = useState(true)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date())
      // Simulate occasional connection issues
      if (Math.random() < 0.05) {
        setIsOnline(false)
        setTimeout(() => setIsOnline(true), 1000)
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center gap-2 text-xs">
      <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
      <span className="text-muted-foreground">
        {isOnline ? 'Live' : 'Reconnecting...'}
      </span>
      <span className="text-muted-foreground">
        {lastUpdate.toLocaleTimeString()}
      </span>
    </div>
  )
}

// Animated data stream
function DataStream() {
  const [dataPoints, setDataPoints] = useState<Array<{id: number, value: number, time: string}>>([])

  useEffect(() => {
    const interval = setInterval(() => {
      setDataPoints(prev => {
        const newPoint = {
          id: Date.now(),
          value: Math.floor(Math.random() * 100),
          time: new Date().toLocaleTimeString()
        }
        return [newPoint, ...prev.slice(0, 4)] // Keep last 5 points
      })
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-1">
      {dataPoints.map((point) => (
        <motion.div
          key={point.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="flex justify-between text-xs text-muted-foreground"
        >
          <span>Data Point</span>
          <span>{point.value}%</span>
          <span>{point.time}</span>
        </motion.div>
      ))}
    </div>
  )
}

export default function HomePage() {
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
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/predictor" className="text-foreground hover:text-primary transition-colors">
              Risk Predictor
            </Link>
            <Link href="/orbital-view" className="text-foreground hover:text-primary transition-colors">
              3D Visualization
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">
              About
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="glass-card hover-lift" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button className="glow-primary hover-lift" asChild>
              <Link href="/predictor">Get Started</Link>
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="hero-gradient relative py-32">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Badge variant="secondary" className="mb-6 glass-card glow-accent">
              <Zap className="h-4 w-4 mr-2" />
              AI-Powered Space Safety
            </Badge>
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl font-bold text-balance mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <span className="text-gradient">SpaceGuard AI</span>
            <br />
            <span className="text-foreground">Protecting Space</span>
            <br />
            <span className="text-gradient">Operations</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Advanced artificial intelligence system for real-time space debris tracking, collision risk assessment, and
            orbital safety predictions. Trusted by leading space agencies worldwide.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button size="lg" className="glow-primary hover-lift text-lg px-8 py-6" asChild>
              <Link href="/predictor">
                Start Risk Analysis <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="glass-card hover-lift text-lg px-8 py-6" asChild>
              <Link href="/orbital-view">View 3D Visualization</Link>
            </Button>
          </motion.div>
        </div>
        
        {/* Floating orbital elements with real-time data */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Data particles */}
          {Array.from({ length: 8 }, (_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary rounded-full glow-primary"
              style={{
                left: `${10 + i * 12}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{ 
                y: [0, -30, 0],
                x: [0, Math.sin(i) * 20, 0],
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{ 
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3
              }}
            />
          ))}
          
          {/* Satellite signals */}
          {Array.from({ length: 5 }, (_, i) => (
            <motion.div
              key={`signal-${i}`}
              className="absolute w-1 h-1 bg-accent rounded-full glow-accent"
              style={{
                left: `${15 + i * 18}%`,
                top: `${60 + Math.sin(i) * 20}%`,
              }}
              animate={{ 
                opacity: [0, 1, 0],
                scale: [0, 2, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
                delay: i * 0.4
              }}
            />
          ))}
          
          {/* Connection lines */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-px h-20 bg-gradient-to-b from-primary to-transparent"
            animate={{ 
              opacity: [0.2, 0.8, 0.2],
              scaleY: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute top-1/3 right-1/4 w-px h-16 bg-gradient-to-b from-accent to-transparent"
            animate={{ 
              opacity: [0.3, 1, 0.3],
              scaleY: [0.3, 1, 0.3]
            }}
            transition={{ 
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6 text-gradient">Advanced Space Safety Features</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Comprehensive AI-powered tools for space debris monitoring, risk assessment, and orbital safety management
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="glass-card hover-lift border-primary/20 group">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Target className="h-10 w-10 text-primary glow-primary" />
                </div>
                <CardTitle className="text-xl">Real-time Tracking</CardTitle>
                <CardDescription className="text-base">
                  Monitor 34,000+ space objects with precision orbital tracking and live updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                    Live satellite positions
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                    Debris trajectory analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                    Collision probability calculations
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="glass-card hover-lift border-primary/20 group">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Shield className="h-10 w-10 text-primary glow-primary" />
                </div>
                <CardTitle className="text-xl">AI Risk Assessment</CardTitle>
                <CardDescription className="text-base">
                  Machine learning algorithms for accurate risk predictions and automated alerts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                    Predictive modeling
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                    Risk classification
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                    Automated alerts
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Card className="glass-card hover-lift border-primary/20 group">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Globe className="h-10 w-10 text-primary glow-primary" />
                </div>
                <CardTitle className="text-xl">3D Visualization</CardTitle>
                <CardDescription className="text-base">
                  Interactive orbital models and immersive space environment mapping
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                    3D orbital display
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                    Interactive controls
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full glow-accent"></div>
                    Real-time updates
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gradient mb-4">Trusted by Space Industry Leaders</h2>
            <p className="text-muted-foreground text-lg">Real-time statistics from our global monitoring network</p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div 
              className="text-center glass-card p-6 rounded-xl hover-lift relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="absolute top-2 right-2">
                <RealTimeIndicator />
              </div>
              <Activity className="h-8 w-8 text-primary mx-auto mb-4 glow-primary" />
              <div className="text-4xl font-bold text-gradient mb-2">
                <AnimatedCounter end={34000} realTime={true} />
                <span className="text-2xl">+</span>
              </div>
              <div className="text-sm text-muted-foreground">Tracked Objects</div>
              <div className="mt-3">
                <DataStream />
              </div>
            </motion.div>
            
            <motion.div 
              className="text-center glass-card p-6 rounded-xl hover-lift relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="absolute top-2 right-2">
                <RealTimeIndicator />
              </div>
              <TrendingUp className="h-8 w-8 text-accent mx-auto mb-4 glow-accent" />
              <div className="text-4xl font-bold text-gradient mb-2">99.8%</div>
              <div className="text-sm text-muted-foreground">Accuracy Rate</div>
              <motion.div 
                className="mt-3 h-2 bg-primary/20 rounded-full overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, delay: 0.5 }}
              >
                <motion.div 
                  className="h-full bg-gradient-to-r from-primary to-accent"
                  initial={{ width: 0 }}
                  animate={{ width: "99.8%" }}
                  transition={{ duration: 2, delay: 1 }}
                />
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="text-center glass-card p-6 rounded-xl hover-lift relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="absolute top-2 right-2">
                <RealTimeIndicator />
              </div>
              <Clock className="h-8 w-8 text-primary mx-auto mb-4 glow-primary" />
              <div className="text-4xl font-bold text-gradient mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Monitoring</div>
              <div className="mt-3 flex justify-center">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            </motion.div>
            
            <motion.div 
              className="text-center glass-card p-6 rounded-xl hover-lift relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="absolute top-2 right-2">
                <RealTimeIndicator />
              </div>
              <Users className="h-8 w-8 text-accent mx-auto mb-4 glow-accent" />
              <div className="text-4xl font-bold text-gradient mb-2">
                <AnimatedCounter end={150} realTime={true} />
                <span className="text-2xl">+</span>
              </div>
              <div className="text-sm text-muted-foreground">Space Agencies</div>
              <div className="mt-3">
                <div className="flex justify-center space-x-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1 h-4 bg-accent/50 rounded-full"
                      animate={{ 
                        scaleY: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{ 
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.2
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Ready to Secure Space Operations?
            </h2>
            <p className="text-muted-foreground mb-12 max-w-2xl mx-auto text-lg leading-relaxed">
              Join leading space agencies and satellite operators using SpaceGuard AI for mission-critical safety decisions.
              Start your free risk analysis today.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button size="lg" className="glow-primary hover-lift text-lg px-8 py-6" asChild>
                <Link href="/predictor">
                  Start Free Analysis <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="glass-card hover-lift text-lg px-8 py-6" asChild>
                <Link href="/orbital-view">Explore 3D View</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="glass-nav border-t border-border/20">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div 
              className="flex items-center gap-3 mb-6 md:mb-0"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="relative">
                <Satellite className="h-8 w-8 text-primary glow-primary" />
                <div className="absolute inset-0 orbital-ring w-8 h-8"></div>
              </div>
              <span className="text-xl font-bold text-gradient">SpaceGuard AI</span>
            </motion.div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <Link href="/about" className="hover:text-primary transition-colors">
                About Us
              </Link>
              <Link href="/contact" className="hover:text-primary transition-colors">
                Contact Support
              </Link>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border/20 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 SpaceGuard AI. All rights reserved. Protecting space operations worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
