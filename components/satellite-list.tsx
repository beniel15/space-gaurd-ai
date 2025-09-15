"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Filter, Download, Eye, Target, AlertTriangle } from "lucide-react"

export function SatelliteList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterRisk, setFilterRisk] = useState("all")

  const satellites = [
    {
      id: "25544",
      name: "International Space Station",
      type: "Space Station",
      country: "International",
      launchDate: "1998-11-20",
      altitude: 408.2,
      inclination: 51.64,
      riskLevel: "low",
      status: "operational",
      lastUpdate: "2024-01-15 14:23:45",
    },
    {
      id: "20580",
      name: "Hubble Space Telescope",
      type: "Observatory",
      country: "USA",
      launchDate: "1990-04-24",
      altitude: 547.0,
      inclination: 28.47,
      riskLevel: "low",
      status: "operational",
      lastUpdate: "2024-01-15 14:22:12",
    },
    {
      id: "48274",
      name: "Starlink-4829",
      type: "Communication",
      country: "USA",
      launchDate: "2023-05-15",
      altitude: 550.5,
      inclination: 53.22,
      riskLevel: "medium",
      status: "operational",
      lastUpdate: "2024-01-15 14:21:33",
    },
    {
      id: "47964",
      name: "OneWeb-0234",
      type: "Communication",
      country: "UK",
      launchDate: "2023-03-09",
      altitude: 1200.0,
      inclination: 87.4,
      riskLevel: "medium",
      status: "operational",
      lastUpdate: "2024-01-15 14:20:55",
    },
    {
      id: "34454",
      name: "Cosmos-2251 Debris",
      type: "Debris",
      country: "Russia",
      launchDate: "1993-06-16",
      altitude: 776.8,
      inclination: 74.04,
      riskLevel: "high",
      status: "uncontrolled",
      lastUpdate: "2024-01-15 14:19:22",
    },
    {
      id: "37849",
      name: "Fengyun-1C Fragment",
      type: "Debris",
      country: "China",
      launchDate: "1999-05-10",
      altitude: 865.2,
      inclination: 98.83,
      riskLevel: "critical",
      status: "uncontrolled",
      lastUpdate: "2024-01-15 14:18:44",
    },
  ]

  const getRiskColor = (level: string) => {
    switch (level) {
      case "critical":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "uncontrolled":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const filteredSatellites = satellites.filter((sat) => {
    const matchesSearch =
      sat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sat.id.includes(searchTerm) ||
      sat.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sat.country.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || sat.type.toLowerCase().includes(filterType.toLowerCase())
    const matchesRisk = filterRisk === "all" || sat.riskLevel === filterRisk
    return matchesSearch && matchesType && matchesRisk
  })

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground">Satellite Database</CardTitle>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search satellites, debris, or NORAD ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-48">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="space station">Space Stations</SelectItem>
              <SelectItem value="communication">Communication</SelectItem>
              <SelectItem value="observatory">Observatory</SelectItem>
              <SelectItem value="debris">Debris</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterRisk} onValueChange={setFilterRisk}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Risk Levels</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Satellite Table */}
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Object</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Country</TableHead>
                <TableHead>Altitude</TableHead>
                <TableHead>Inclination</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSatellites.map((satellite) => (
                <TableRow key={satellite.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium text-card-foreground">{satellite.name}</div>
                      <div className="text-sm text-muted-foreground">NORAD: {satellite.id}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{satellite.type}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{satellite.country}</TableCell>
                  <TableCell className="text-muted-foreground">{satellite.altitude} km</TableCell>
                  <TableCell className="text-muted-foreground">{satellite.inclination}°</TableCell>
                  <TableCell>
                    <Badge className={getRiskColor(satellite.riskLevel)}>
                      {satellite.riskLevel === "critical" && <AlertTriangle className="w-3 h-3 mr-1" />}
                      {satellite.riskLevel}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(satellite.status)}>{satellite.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Target className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredSatellites.length === 0 && (
          <div className="text-center py-8">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-card-foreground">No satellites found</h3>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
          <div className="text-center">
            <div className="text-2xl font-bold text-card-foreground">{filteredSatellites.length}</div>
            <div className="text-sm text-muted-foreground">Total Objects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-card-foreground">
              {filteredSatellites.filter((s) => s.status === "operational").length}
            </div>
            <div className="text-sm text-muted-foreground">Operational</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-card-foreground">
              {filteredSatellites.filter((s) => s.type === "Debris").length}
            </div>
            <div className="text-sm text-muted-foreground">Debris Objects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-card-foreground">
              {filteredSatellites.filter((s) => s.riskLevel === "high" || s.riskLevel === "critical").length}
            </div>
            <div className="text-sm text-muted-foreground">High Risk</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
