"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Waves, Globe, ChevronUp, MapPin, Calendar, Filter, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useLanguage } from "@/hooks/use-language"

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
  upvotes: number
  userUpvoted: boolean
  confidence?: number
  riskScore?: number
  categories?: string[]
  recommendations?: string[]
}

export default function FeedPage() {
  const [reports, setReports] = useState<HazardReport[]>([])
  const [filteredReports, setFilteredReports] = useState<HazardReport[]>([])
  const [filterRisk, setFilterRisk] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<"recent" | "upvotes">("recent")
  const { t, language, setLanguage } = useLanguage()

  useEffect(() => {
    console.log("[v0] Loading reports from localStorage...")
    const storedReports = localStorage.getItem("wavewatch-reports")
    console.log("[v0] Raw stored reports:", storedReports)

    if (storedReports) {
      try {
        const parsedReports = JSON.parse(storedReports).map((report: any) => {
          console.log("[v0] Processing report:", report)
          return {
            ...report,
            timestamp: new Date(report.timestamp),
            upvotes: report.upvotes || Math.floor(Math.random() * 20) + 1,
            userUpvoted: report.userUpvoted || false,
            // Ensure detectedKeywords exists
            detectedKeywords: report.detectedKeywords || [],
            // Preserve additional fields from upload page
            confidence: report.confidence,
            riskScore: report.riskScore,
            categories: report.categories || [],
            recommendations: report.recommendations || [],
          }
        })
        console.log("[v0] Processed reports:", parsedReports)
        console.log("[v0] Number of reports loaded:", parsedReports.length)
        setReports(parsedReports)
      } catch (error) {
        console.error("[v0] Error parsing stored reports:", error)
        // Fall back to sample data if parsing fails
        loadSampleData()
      }
    } else {
      console.log("[v0] No stored reports found, loading sample data")
      loadSampleData()
    }
  }, [])

  const loadSampleData = () => {
    const sampleReports: HazardReport[] = [
      {
        id: "1",
        image: "/ocean-waves.png",
        caption: "High waves observed near the coast, dangerous conditions for small boats",
        location: { lat: 19.076, lng: 72.8777, address: "Mumbai, Maharashtra, India" },
        riskLevel: "high",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        detectedKeywords: ["high waves", "dangerous"],
        upvotes: 15,
        userUpvoted: false,
        confidence: 0.9,
        riskScore: 85,
        categories: ["waves", "coastal"],
        recommendations: ["Avoid small boats", "Stay informed"],
      },
      {
        id: "2",
        image: "/coastal-flooding.jpg",
        caption: "Minor flooding in coastal areas due to high tide",
        location: { lat: 15.2993, lng: 74.124, address: "Goa, India" },
        riskLevel: "medium",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        detectedKeywords: ["flooding", "tide"],
        upvotes: 8,
        userUpvoted: false,
        confidence: 0.7,
        riskScore: 60,
        categories: ["flooding", "tide"],
        recommendations: ["Check local advisories", "Be cautious"],
      },
      {
        id: "3",
        image: "/calm-ocean.jpg",
        caption: "High tides crash onto Mumbai’s Marine Drive, causing flooding and safety concerns for nearby citizens.",
        location: { lat: 11.9416, lng: 79.8083, address: "Mumbai, India" },
        riskLevel: "low",
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        detectedKeywords: [],
        upvotes: 3,
        userUpvoted: false,
        confidence: 0.5,
        riskScore: 30,
        categories: ["tides"],
        recommendations: ["Proceed with caution"],
      },
    ]
    setReports(sampleReports)
    localStorage.setItem("wavewatch-reports", JSON.stringify(sampleReports))
  }

  useEffect(() => {
    let filtered = reports

    // Filter by risk level
    if (filterRisk !== "all") {
      filtered = filtered.filter((report) => report.riskLevel === filterRisk)
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (report) =>
          report.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
          report.location.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
          report.detectedKeywords.some((keyword) => keyword.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    // Sort reports
    if (sortBy === "recent") {
      filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    } else if (sortBy === "upvotes") {
      filtered.sort((a, b) => b.upvotes - a.upvotes)
    }

    setFilteredReports(filtered)
  }, [reports, filterRisk, searchQuery, sortBy])

  const handleUpvote = (reportId: string) => {
    const updatedReports = reports.map((report) => {
      if (report.id === reportId) {
        const newUpvotes = report.userUpvoted ? report.upvotes - 1 : report.upvotes + 1
        const newUserUpvoted = !report.userUpvoted
        return { ...report, upvotes: newUpvotes, userUpvoted: newUserUpvoted }
      }
      return report
    })

    setReports(updatedReports)
    console.log("[v0] Updated reports after upvote:", updatedReports)
    localStorage.setItem("wavewatch-reports", JSON.stringify(updatedReports))
  }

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
            <Link href="/map">
              <Button variant="outline">View Map</Button>
            </Link>
            <Link href="/upload">
              <Button className="bg-primary hover:bg-primary/90">Report Hazard</Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80 space-y-6">
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Search & Filter
                </h2>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Search */}
                <div>
                  <Input
                    placeholder="Search reports..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full"
                  />
                </div>

                {/* Risk Level Filter */}
                <div>
                  <h3 className="font-medium mb-2 flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    Risk Level
                  </h3>
                  <div className="space-y-2">
                    <Button
                      variant={filterRisk === "all" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilterRisk("all")}
                      className="w-full justify-start"
                    >
                      All Reports ({reports.length})
                    </Button>
                    <Button
                      variant={filterRisk === "high" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilterRisk("high")}
                      className="w-full justify-start"
                    >
                      <div className="w-3 h-3 bg-red-600 rounded-full mr-2" />
                      High Risk ({reports.filter((r) => r.riskLevel === "high").length})
                    </Button>
                    <Button
                      variant={filterRisk === "medium" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilterRisk("medium")}
                      className="w-full justify-start"
                    >
                      <div className="w-3 h-3 bg-amber-600 rounded-full mr-2" />
                      Medium Risk ({reports.filter((r) => r.riskLevel === "medium").length})
                    </Button>
                    <Button
                      variant={filterRisk === "low" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilterRisk("low")}
                      className="w-full justify-start"
                    >
                      <div className="w-3 h-3 bg-green-600 rounded-full mr-2" />
                      Low Risk ({reports.filter((r) => r.riskLevel === "low").length})
                    </Button>
                  </div>
                </div>

                {/* Sort Options */}
                <div>
                  <h3 className="font-medium mb-2">Sort By</h3>
                  <div className="space-y-2">
                    <Button
                      variant={sortBy === "recent" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSortBy("recent")}
                      className="w-full justify-start"
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Most Recent
                    </Button>
                    <Button
                      variant={sortBy === "upvotes" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSortBy("upvotes")}
                      className="w-full justify-start"
                    >
                      <ChevronUp className="h-4 w-4 mr-2" />
                      Most Upvoted
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Reports Feed */}
          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-2">Hazard Reports Feed</h1>
              <p className="text-muted-foreground">
                Latest ocean hazard reports from the community ({filteredReports.length} reports)
              </p>
            </div>

            {filteredReports.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <Waves className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-medium mb-2">No reports found</h3>
                  <p className="text-muted-foreground mb-4">
                    {searchQuery || filterRisk !== "all"
                      ? "Try adjusting your search or filter criteria"
                      : "Be the first to report an ocean hazard"}
                  </p>
                  <Link href="/upload">
                    <Button className="bg-primary hover:bg-primary/90">Report Hazard</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {filteredReports.map((report) => (
                  <Card key={report.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="flex flex-col md:flex-row">
                      {/* Image */}
                      <div className="md:w-64 h-48 md:h-auto">
                        <img
                          src={report.image || "/placeholder.svg"}
                          alt="Hazard report"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className={getRiskLevelColor(report.riskLevel)}>
                                {report.riskLevel.toUpperCase()} RISK
                              </Badge>
                              <span className="text-sm text-muted-foreground">{formatTimeAgo(report.timestamp)}</span>
                            </div>
                            <p className="text-foreground mb-3 leading-relaxed">{report.caption}</p>

                            {/* Keywords */}
                            {report.detectedKeywords.length > 0 && (
                              <div className="flex flex-wrap gap-1 mb-3">
                                {report.detectedKeywords.map((keyword) => (
                                  <Badge key={keyword} variant="secondary" className="text-xs">
                                    {keyword}
                                  </Badge>
                                ))}
                              </div>
                            )}

                            {/* Location */}
                            <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
                              <MapPin className="h-4 w-4" />
                              <span>{report.location.address}</span>
                            </div>
                          </div>

                          {/* Upvote Button */}
                          <div className="flex flex-col items-center ml-4">
                            <Button
                              variant={report.userUpvoted ? "default" : "outline"}
                              size="sm"
                              onClick={() => handleUpvote(report.id)}
                              className={`flex flex-col h-auto py-2 px-3 ${
                                report.userUpvoted ? "bg-primary text-primary-foreground" : ""
                              }`}
                            >
                              <ChevronUp className="h-5 w-5" />
                              <span className="text-xs font-medium">{report.upvotes}</span>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
