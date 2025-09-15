"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Play, RotateCcw } from "lucide-react"

interface PredictionFormData {
  primaryObject: string
  secondaryObject: string
  timeHorizon: number[]
  altitude: string
  inclination: string
  eccentricity: string
  raan: string
  argPerigee: string
  trueAnomaly: string
  objectType: string
  massEstimate: string
  crossSection: string
  advancedMode: boolean
  atmosphericDrag: boolean
  solarRadiation: boolean
  gravitationalPerturbations: boolean
}

export function PredictionForm() {
  const [formData, setFormData] = useState<PredictionFormData>({
    primaryObject: "",
    secondaryObject: "",
    timeHorizon: [72],
    altitude: "",
    inclination: "",
    eccentricity: "",
    raan: "",
    argPerigee: "",
    trueAnomaly: "",
    objectType: "",
    massEstimate: "",
    crossSection: "",
    advancedMode: false,
    atmosphericDrag: true,
    solarRadiation: true,
    gravitationalPerturbations: true,
  })

  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate AI prediction processing
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Trigger results update (in real app, this would call an API)
    window.dispatchEvent(new CustomEvent("predictionComplete", { detail: formData }))

    setIsLoading(false)
  }

  const handleReset = () => {
    setFormData({
      primaryObject: "",
      secondaryObject: "",
      timeHorizon: [72],
      altitude: "",
      inclination: "",
      eccentricity: "",
      raan: "",
      argPerigee: "",
      trueAnomaly: "",
      objectType: "",
      massEstimate: "",
      crossSection: "",
      advancedMode: false,
      atmosphericDrag: true,
      solarRadiation: true,
      gravitationalPerturbations: true,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Object Selection */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="primaryObject">Primary Object (NORAD ID or Name)</Label>
          <Input
            id="primaryObject"
            placeholder="e.g., ISS, 25544, Starlink-4829"
            value={formData.primaryObject}
            onChange={(e) => setFormData({ ...formData, primaryObject: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="secondaryObject">Secondary Object (Optional)</Label>
          <Input
            id="secondaryObject"
            placeholder="e.g., Cosmos-2251 debris, 34454"
            value={formData.secondaryObject}
            onChange={(e) => setFormData({ ...formData, secondaryObject: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="objectType">Object Type</Label>
          <Select
            value={formData.objectType}
            onValueChange={(value) => setFormData({ ...formData, objectType: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select object type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active-satellite">Active Satellite</SelectItem>
              <SelectItem value="inactive-satellite">Inactive Satellite</SelectItem>
              <SelectItem value="rocket-body">Rocket Body</SelectItem>
              <SelectItem value="debris-fragment">Debris Fragment</SelectItem>
              <SelectItem value="unknown">Unknown</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Time Horizon */}
      <div className="space-y-2">
        <Label>Prediction Time Horizon: {formData.timeHorizon[0]} hours</Label>
        <Slider
          value={formData.timeHorizon}
          onValueChange={(value) => setFormData({ ...formData, timeHorizon: value })}
          max={168}
          min={1}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>1 hour</span>
          <span>1 week (168 hours)</span>
        </div>
      </div>

      {/* Orbital Elements */}
      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle className="text-sm">Orbital Elements (Optional - Auto-fetched if NORAD ID provided)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="altitude">Altitude (km)</Label>
              <Input
                id="altitude"
                placeholder="408.0"
                value={formData.altitude}
                onChange={(e) => setFormData({ ...formData, altitude: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="inclination">Inclination (°)</Label>
              <Input
                id="inclination"
                placeholder="51.64"
                value={formData.inclination}
                onChange={(e) => setFormData({ ...formData, inclination: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="eccentricity">Eccentricity</Label>
              <Input
                id="eccentricity"
                placeholder="0.0001"
                value={formData.eccentricity}
                onChange={(e) => setFormData({ ...formData, eccentricity: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="raan">RAAN (°)</Label>
              <Input
                id="raan"
                placeholder="125.2"
                value={formData.raan}
                onChange={(e) => setFormData({ ...formData, raan: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Advanced Options */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Switch
            id="advancedMode"
            checked={formData.advancedMode}
            onCheckedChange={(checked) => setFormData({ ...formData, advancedMode: checked })}
          />
          <Label htmlFor="advancedMode">Advanced Perturbation Models</Label>
        </div>

        {formData.advancedMode && (
          <Card className="bg-muted/50">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="atmosphericDrag"
                  checked={formData.atmosphericDrag}
                  onCheckedChange={(checked) => setFormData({ ...formData, atmosphericDrag: checked })}
                />
                <Label htmlFor="atmosphericDrag">Atmospheric Drag</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="solarRadiation"
                  checked={formData.solarRadiation}
                  onCheckedChange={(checked) => setFormData({ ...formData, solarRadiation: checked })}
                />
                <Label htmlFor="solarRadiation">Solar Radiation Pressure</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="gravitationalPerturbations"
                  checked={formData.gravitationalPerturbations}
                  onCheckedChange={(checked) => setFormData({ ...formData, gravitationalPerturbations: checked })}
                />
                <Label htmlFor="gravitationalPerturbations">Gravitational Perturbations</Label>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <Button
          type="submit"
          className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
          disabled={isLoading || !formData.primaryObject}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating Prediction...
            </>
          ) : (
            <>
              <Play className="mr-2 h-4 w-4" />
              Run AI Prediction
            </>
          )}
        </Button>
        <Button type="button" variant="outline" onClick={handleReset} disabled={isLoading}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
      </div>
    </form>
  )
}
