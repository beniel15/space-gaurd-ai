"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Satellite, ArrowLeft, Play, Pause, RotateCcw, Zap, AlertTriangle, Info, Globe, Activity } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

// 3D Scene Component - Simplified for compatibility
function OrbitalScene({ isPlaying, timeSpeed, showDebris, showSatellites }: {
  isPlaying: boolean
  timeSpeed: number[]
  showDebris: boolean
  showSatellites: boolean
}) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-radial from-blue-900/20 to-black">
      <div className="relative">
        {/* Earth */}
        <div className="w-32 h-32 bg-blue-500 rounded-full mx-auto mb-8 glow-primary"></div>
        
        {/* Orbital Rings */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-48 h-48 border border-blue-500/30 rounded-full"></div>
          <div className="w-64 h-64 border border-blue-500/20 rounded-full"></div>
          <div className="w-80 h-80 border border-blue-500/10 rounded-full"></div>
        </div>
        
        {/* Satellites */}
        {showSatellites && (
          <>
            <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-green-500 rounded-full glow-accent transform -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-yellow-500 rounded-full glow-accent transform -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-purple-500 rounded-full glow-accent transform -translate-x-1/2 -translate-y-1/2"></div>
          </>
        )}
        
        {/* Debris */}
        {showDebris && (
          <div className="absolute inset-0">
            {Array.from({ length: 15 }, (_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-red-500 rounded-full glow-danger"
                style={{
                  left: `${50 + Math.sin(i * 0.5) * 20}%`,
                  top: `${50 + Math.cos(i * 0.5) * 20}%`,
                }}
              ></div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function OrbitalViewPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [timeSpeed, setTimeSpeed] = useState([1])
  const [showDebris, setShowDebris] = useState(true)
  const [showSatellites, setShowSatellites] = useState(true)
  const [selectedObject, setSelectedObject] = useState<string | null>(null)

  const mockSatellites = [
    { id: "iss", name: "International Space Station", altitude: 408, risk: "Low", status: "Active" },
    { id: "hubble", name: "Hubble Space Telescope", altitude: 547, risk: "Medium", status: "Active" },
    { id: "gps1", name: "GPS Block III-1", altitude: 20200, risk: "Low", status: "Active" },
    { id: "starlink1", name: "Starlink-1007", altitude: 550, risk: "High", status: "Active" },
  ]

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
              <Link href="/predictor">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Predictor
              </Link>
            </Button>
            <Button className="glow-primary hover-lift" asChild>
              <Link href="/">Home</Link>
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
              <Globe className="h-4 w-4 mr-2" />
              3D Visualization
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">
              3D Orbital Visualization
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Interactive 3D view of satellites, space debris, and collision risks in Earth's orbit. 
              Explore real-time orbital dynamics with immersive controls.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* 3D Visualization */}
            <motion.div 
              className="lg:col-span-3"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="glass-card hover-lift border-primary/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl text-gradient">Live Orbital View</CardTitle>
                      <CardDescription className="text-base">
                        Interactive 3D model of Earth's orbital environment
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button 
                        variant="outline" 
                        className="glass-card hover-lift"
                        onClick={() => setIsPlaying(!isPlaying)}
                      >
                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </Button>
                      <Button
                        variant="outline"
                        className="glass-card hover-lift"
                        onClick={() => setIsPlaying(false)}
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative bg-black rounded-xl overflow-hidden border border-primary/20">
                    <div className="w-full h-[600px]">
                      <OrbitalScene 
                        isPlaying={isPlaying}
                        timeSpeed={timeSpeed}
                        showDebris={showDebris}
                        showSatellites={showSatellites}
                      />
                    </div>

                    {/* Overlay Controls */}
                    <div className="absolute top-4 left-4 space-y-3">
                      <Badge variant="secondary" className="glass-card glow-accent">
                        <Zap className="h-3 w-3 mr-1" />
                        Live Data
                      </Badge>
                      <div className="text-xs text-white glass-card px-3 py-2 rounded-lg">
                        Speed: {timeSpeed[0]}x
                      </div>
                    </div>

                    {/* Legend */}
                    <div className="absolute bottom-4 left-4 glass-card p-4 rounded-lg text-white text-sm space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-primary rounded-full glow-primary"></div>
                        <span>Earth</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-accent rounded-full glow-accent"></div>
                        <span>Active Satellites</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-red-500 rounded-full glow-danger"></div>
                        <span>Space Debris</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Controls & Info Panel */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {/* Simulation Controls */}
              <Card className="glass-card hover-lift border-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="h-5 w-5 text-primary glow-primary" />
                    <CardTitle className="text-lg text-gradient">Controls</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Time Speed: {timeSpeed[0]}x</Label>
                    <Slider 
                      value={timeSpeed} 
                      onValueChange={setTimeSpeed} 
                      max={10} 
                      min={0.1} 
                      step={0.1}
                      className="w-full"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 glass-card rounded-lg">
                    <Label htmlFor="show-satellites" className="text-sm">Show Satellites</Label>
                    <Switch 
                      id="show-satellites" 
                      checked={showSatellites} 
                      onCheckedChange={setShowSatellites}
                      className="data-[state=checked]:bg-primary"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 glass-card rounded-lg">
                    <Label htmlFor="show-debris" className="text-sm">Show Debris</Label>
                    <Switch 
                      id="show-debris" 
                      checked={showDebris} 
                      onCheckedChange={setShowDebris}
                      className="data-[state=checked]:bg-primary"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Tracked Objects */}
              <Card className="glass-card hover-lift border-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Satellite className="h-5 w-5 text-primary glow-primary" />
                    <CardTitle className="text-lg text-gradient">Tracked Objects</CardTitle>
                  </div>
                  <CardDescription className="text-sm">Click to focus on object</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockSatellites.map((sat) => (
                      <motion.div
                        key={sat.id}
                        className={`p-3 rounded-lg border cursor-pointer transition-all hover-lift ${
                          selectedObject === sat.id
                            ? "border-primary bg-primary/10 glow-primary"
                            : "border-primary/20 glass-card hover:border-primary/50"
                        }`}
                        onClick={() => setSelectedObject(sat.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-sm">{sat.name}</p>
                            <p className="text-xs text-muted-foreground">{sat.altitude} km</p>
                          </div>
                          <Badge
                            variant={
                              sat.risk === "High" ? "destructive" : sat.risk === "Medium" ? "secondary" : "outline"
                            }
                            className={`text-xs ${
                              sat.risk === "High" ? "glow-danger" : 
                              sat.risk === "Medium" ? "glow-accent" : "glow-primary"
                            }`}
                          >
                            {sat.risk}
                          </Badge>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Current Alerts */}
              <Card className="glass-card hover-lift border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-gradient">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 glow-accent" />
                    Active Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <motion.div 
                      className="p-4 glass-card rounded-lg border-yellow-500/20 glow-accent"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0 glow-accent" />
                        <div>
                          <p className="text-sm font-medium">Conjunction Warning</p>
                          <p className="text-xs text-muted-foreground">Starlink-1007 approaching debris field</p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div 
                      className="p-4 glass-card rounded-lg border-primary/20 glow-primary"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 }}
                    >
                      <div className="flex items-start gap-3">
                        <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0 glow-primary" />
                        <div>
                          <p className="text-sm font-medium">Solar Activity</p>
                          <p className="text-xs text-muted-foreground">Increased atmospheric drag expected</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}