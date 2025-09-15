"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Satellite, ArrowLeft, Play, RotateCcw, Download, AlertTriangle, CheckCircle, Zap, Shield, Globe } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export default function PredictorPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [progress, setProgress] = useState(0)

  const runAnalysis = () => {
    setIsAnalyzing(true)
    setShowResults(false)
    setProgress(0)

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsAnalyzing(false)
          setShowResults(true)
          return 100
        }
        return prev + 10
      })
    }, 200)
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
          <div className="flex items-center gap-3">
            <Button variant="outline" className="glass-card hover-lift" asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <Button className="glow-primary hover-lift" asChild>
              <Link href="/orbital-view">3D Orbital View</Link>
            </Button>
          </div>
        </div>
      </motion.nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="secondary" className="mb-6 glass-card glow-accent">
              <Zap className="h-4 w-4 mr-2" />
              AI Risk Assessment
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">
              Space Debris Risk Predictor
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Enter satellite parameters to analyze collision risks and receive AI-powered safety recommendations 
              with real-time orbital data analysis.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Input Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="glass-card hover-lift border-primary/20">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10">
                    <Shield className="h-10 w-10 text-primary glow-primary" />
                  </div>
                  <CardTitle className="text-2xl text-gradient">Satellite Parameters</CardTitle>
                  <CardDescription className="text-base">
                    Configure orbital parameters for comprehensive risk analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="altitude" className="text-sm font-medium">Altitude (km)</Label>
                      <Input 
                        id="altitude" 
                        placeholder="550" 
                        defaultValue="550" 
                        className="glass-card border-primary/20 focus:border-primary focus:glow-primary"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="inclination" className="text-sm font-medium">Inclination (°)</Label>
                      <Input 
                        id="inclination" 
                        placeholder="53.0" 
                        defaultValue="53.0" 
                        className="glass-card border-primary/20 focus:border-primary focus:glow-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="eccentricity" className="text-sm font-medium">Eccentricity</Label>
                      <Input 
                        id="eccentricity" 
                        placeholder="0.001" 
                        defaultValue="0.001" 
                        className="glass-card border-primary/20 focus:border-primary focus:glow-primary"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="raan" className="text-sm font-medium">RAAN (°)</Label>
                      <Input 
                        id="raan" 
                        placeholder="45.0" 
                        defaultValue="45.0" 
                        className="glass-card border-primary/20 focus:border-primary focus:glow-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="mission-type" className="text-sm font-medium">Mission Type</Label>
                    <Select defaultValue="communication">
                      <SelectTrigger className="glass-card border-primary/20 focus:border-primary focus:glow-primary">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-primary/20">
                        <SelectItem value="communication">Communication</SelectItem>
                        <SelectItem value="earth-observation">Earth Observation</SelectItem>
                        <SelectItem value="navigation">Navigation</SelectItem>
                        <SelectItem value="scientific">Scientific</SelectItem>
                        <SelectItem value="military">Military</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="duration" className="text-sm font-medium">Mission Duration</Label>
                    <Select defaultValue="5-years">
                      <SelectTrigger className="glass-card border-primary/20 focus:border-primary focus:glow-primary">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-primary/20">
                        <SelectItem value="1-year">1 Year</SelectItem>
                        <SelectItem value="3-years">3 Years</SelectItem>
                        <SelectItem value="5-years">5 Years</SelectItem>
                        <SelectItem value="10-years">10 Years</SelectItem>
                        <SelectItem value="15-years">15+ Years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="pt-6 space-y-4">
                    <Button 
                      className="w-full glow-primary hover-lift text-lg py-6" 
                      onClick={runAnalysis} 
                      disabled={isAnalyzing}
                    >
                      {isAnalyzing ? (
                        <>
                          <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Processing Analysis...
                        </>
                      ) : (
                        <>
                          <Play className="mr-2 h-5 w-5" />
                          Run Risk Analysis
                        </>
                      )}
                    </Button>

                    <AnimatePresence>
                      {isAnalyzing && (
                        <motion.div 
                          className="space-y-3"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Analyzing orbital parameters...</span>
                            <span className="text-primary font-medium">{progress}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Results Panel */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Card className="glass-card hover-lift border-primary/20">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10">
                    <Globe className="h-10 w-10 text-primary glow-primary" />
                  </div>
                  <CardTitle className="text-2xl text-gradient">Risk Analysis Results</CardTitle>
                  <CardDescription className="text-base">
                    AI-powered collision risk assessment and safety recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <AnimatePresence mode="wait">
                    {!showResults && !isAnalyzing && (
                      <motion.div 
                        className="text-center py-16 text-muted-foreground"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <div className="relative mx-auto mb-6 w-16 h-16">
                          <Satellite className="h-16 w-16 mx-auto opacity-30" />
                          <div className="absolute inset-0 orbital-ring w-16 h-16"></div>
                        </div>
                        <p className="text-lg">Run analysis to see risk predictions</p>
                        <p className="text-sm mt-2">Enter satellite parameters and click "Run Risk Analysis"</p>
                      </motion.div>
                    )}

                    {isAnalyzing && (
                      <motion.div 
                        className="text-center py-16"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <div className="relative mx-auto mb-6 w-16 h-16">
                          <div className="animate-spin h-16 w-16 border-4 border-primary border-t-transparent rounded-full glow-primary"></div>
                        </div>
                        <p className="text-muted-foreground text-lg">Processing orbital data...</p>
                        <p className="text-sm mt-2">Analyzing collision risks with AI algorithms</p>
                      </motion.div>
                    )}

                    {showResults && (
                      <motion.div 
                        className="space-y-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                      >
                        {/* Overall Risk Score */}
                        <motion.div 
                          className="text-center p-8 glass-card rounded-xl border-primary/20 glow-accent"
                          initial={{ scale: 0.9 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.2 }}
                        >
                          <div className="text-5xl font-bold text-gradient mb-3">2.3%</div>
                          <div className="text-sm text-muted-foreground mb-4">Collision Probability (5 years)</div>
                          <Badge variant="secondary" className="pulse-risk-low">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Low Risk
                          </Badge>
                        </motion.div>

                        {/* Risk Factors */}
                        <motion.div 
                          className="space-y-4"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                        >
                          <h4 className="font-semibold text-lg text-gradient">Risk Factors</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 glass-card rounded-lg">
                              <span className="text-sm">Debris Density</span>
                              <Badge variant="outline" className="glow-accent">Medium</Badge>
                            </div>
                            <div className="flex justify-between items-center p-3 glass-card rounded-lg">
                              <span className="text-sm">Orbital Congestion</span>
                              <Badge variant="outline" className="glow-primary">Low</Badge>
                            </div>
                            <div className="flex justify-between items-center p-3 glass-card rounded-lg">
                              <span className="text-sm">Solar Activity</span>
                              <Badge variant="outline" className="glow-danger">High</Badge>
                            </div>
                          </div>
                        </motion.div>

                        {/* Recommendations */}
                        <motion.div 
                          className="space-y-4"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.6 }}
                        >
                          <h4 className="font-semibold text-lg text-gradient">Recommendations</h4>
                          <div className="space-y-3 text-sm">
                            <div className="flex items-start gap-3 p-3 glass-card rounded-lg">
                              <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0 glow-accent" />
                              <span>Current orbital parameters are within safe limits</span>
                            </div>
                            <div className="flex items-start gap-3 p-3 glass-card rounded-lg">
                              <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                              <span>Monitor solar activity for potential orbital decay</span>
                            </div>
                            <div className="flex items-start gap-3 p-3 glass-card rounded-lg">
                              <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0 glow-accent" />
                              <span>Implement collision avoidance maneuvers if needed</span>
                            </div>
                          </div>
                        </motion.div>

                        {/* Actions */}
                        <motion.div 
                          className="flex gap-3 pt-6"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.8 }}
                        >
                          <Button variant="outline" className="glass-card hover-lift flex-1">
                            <Download className="mr-2 h-4 w-4" />
                            Export Report
                          </Button>
                          <Button variant="outline" className="glass-card hover-lift flex-1" onClick={() => setShowResults(false)}>
                            <RotateCcw className="mr-2 h-4 w-4" />
                            Reset
                          </Button>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
