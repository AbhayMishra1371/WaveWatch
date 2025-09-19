"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Waves, MapPin, Globe, Filter, Calendar } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/hooks/use-language"
import { MapComponent } from "@/components/map-component"

interface HazardReport {
  id: string
  image: string
  caption: string
  location: {
    lat: number
    lng: number
    address: string
  }
  riskLevel: "low" | "medium" | "high"
  timestamp: Date
  detectedKeywords: string[]
}

export default function MapPage() {
  const [reports, setReports] = useState<HazardReport[]>([])
  const [selectedReport, setSelectedReport] = useState<HazardReport | null>(null)
  const [filterRisk, setFilterRisk] = useState<string>("all")
  const { t, language, setLanguage } = useLanguage()

  useEffect(() => {
    // Load reports from localStorage
    const storedReports = localStorage.getItem("wavewatch-reports")
    if (storedReports) {
      const parsedReports = JSON.parse(storedReports).map((report: any) => ({
        ...report,
        timestamp: new Date(report.timestamp),
      }))
      setReports(parsedReports)
    } else {
      // Add some sample data for demonstration
      const sampleReports: HazardReport[] = [
        {
          id: "1",
          image: "/ocean-waves.png",
          caption: "High waves observed near the coast, dangerous conditions for small boats",
          location: { lat: 19.076, lng: 72.8777, address: "Mumbai, Maharashtra, India" },
          riskLevel: "high",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          detectedKeywords: ["high waves", "dangerous"],
        },
        {
          id: "2",
          image: "/coastal-flooding.jpg",
          caption: "Minor flooding in coastal areas due to high tide",
          location: { lat: 15.2993, lng: 74.124, address: "Goa, India" },
          riskLevel: "medium",
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
          detectedKeywords: ["flooding", "tide"],
        },
        {
          id: "3",
          image: "/calm-ocean.jpg",
          caption: "Calm conditions, good visibility",
          location: { lat: 11.9416, lng: 79.8083, address: "Puducherry, India" },
          riskLevel: "low",
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
          detectedKeywords: [],
        },
      ]
      setReports(sampleReports)
      localStorage.setItem("wavewatch-reports", JSON.stringify(sampleReports))
    }
  }, [])

  const filteredReports = reports.filter((report) => {
    if (filterRisk === "all") return true
    return report.riskLevel === filterRisk
  })

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getMarkerColor = (level: string) => {
    switch (level) {
      case "high":
        return "#dc2626" // red-600
      case "medium":
        return "#d97706" // amber-600
      case "low":
        return "#16a34a" // green-600
      default:
        return "#6b7280" // gray-500
    }
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Less than 1 hour ago"
    if (diffInHours === 1) return "1 hour ago"
    if (diffInHours < 24) return `${diffInHours} hours ago`

    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays === 1) return "1 day ago"
    return `${diffInDays} days ago`
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Waves className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">WaveWatch</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white rounded-lg p-2 shadow-sm border">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent border-none outline-none text-sm"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
                <option value="mr">मराठी</option>
              </select>
            </div>
            <Link href="/upload">
              <Button className="bg-primary hover:bg-primary/90">Report Hazard</Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Map Section */}
        <div className="flex-1 relative">
          <MapComponent reports={filteredReports} onMarkerClick={setSelectedReport} getMarkerColor={getMarkerColor} />

          {/* Filter Controls */}
          <div className="absolute top-4 left-4 z-10">
            <Card className="shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filter by Risk Level
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-col gap-2">
                  <Button
                    variant={filterRisk === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterRisk("all")}
                    className="justify-start"
                  >
                    All Reports ({reports.length})
                  </Button>
                  <Button
                    variant={filterRisk === "high" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterRisk("high")}
                    className="justify-start"
                  >
                    <div className="w-3 h-3 bg-red-600 rounded-full mr-2" />
                    High Risk ({reports.filter((r) => r.riskLevel === "high").length})
                  </Button>
                  <Button
                    variant={filterRisk === "medium" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterRisk("medium")}
                    className="justify-start"
                  >
                    <div className="w-3 h-3 bg-amber-600 rounded-full mr-2" />
                    Medium Risk ({reports.filter((r) => r.riskLevel === "medium").length})
                  </Button>
                  <Button
                    variant={filterRisk === "low" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterRisk("low")}
                    className="justify-start"
                  >
                    <div className="w-3 h-3 bg-green-600 rounded-full mr-2" />
                    Low Risk ({reports.filter((r) => r.riskLevel === "low").length})
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 z-10">
            <Card className="shadow-lg">
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm mb-2">Risk Level Legend</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-600 rounded-full" />
                    <span>High Risk - Immediate danger</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-amber-600 rounded-full" />
                    <span>Medium Risk - Caution advised</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-600 rounded-full" />
                    <span>Low Risk - Normal conditions</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Report Details Sidebar */}
        <div className="w-96 bg-white border-l border-border overflow-y-auto">
          {selectedReport ? (
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Hazard Report</h2>
                <Badge className={getRiskLevelColor(selectedReport.riskLevel)}>
                  {selectedReport.riskLevel.toUpperCase()}
                </Badge>
              </div>

              <div className="space-y-4">
                <div>
                  <img
                    src={selectedReport.image || "/placeholder.svg"}
                    alt="Hazard report"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>

                <div>
                  <h3 className="font-medium mb-2">Description</h3>
                  <p className="text-sm text-muted-foreground">{selectedReport.caption}</p>
                </div>

                {selectedReport.detectedKeywords.length > 0 && (
                  <div>
                    <h3 className="font-medium mb-2">Detected Keywords</h3>
                    <div className="flex flex-wrap gap-1">
                      {selectedReport.detectedKeywords.map((keyword) => (
                        <Badge key={keyword} variant="secondary" className="text-xs">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="font-medium mb-2 flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Location
                  </h3>
                  <p className="text-sm text-muted-foreground">{selectedReport.location.address}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {selectedReport.location.lat.toFixed(6)}, {selectedReport.location.lng.toFixed(6)}
                  </p>
                </div>

                <div>
                  <h3 className="font-medium mb-2 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Reported
                  </h3>
                  <p className="text-sm text-muted-foreground">{formatTimeAgo(selectedReport.timestamp)}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium mb-2">Select a Report</h3>
              <p className="text-sm text-muted-foreground">
                Click on a marker on the map to view detailed information about the hazard report.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
