"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Waves, Upload, MapPin, Camera, AlertTriangle, Globe, X, Brain, TrendingUp } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/hooks/use-language"
import { AIRiskDetector } from "@/lib/ai-risk-detector"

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
  confidence: number
  riskScore: number
  categories: string[]
  recommendations: string[]
}

export default function UploadPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string>("")
  const [caption, setCaption] = useState("")
  const [location, setLocation] = useState<{ lat: number; lng: number; address: string } | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [analysis, setAnalysis] = useState<any>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { t, language, setLanguage } = useLanguage()

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string
        setPreviewUrl(dataUrl)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string
        setPreviewUrl(dataUrl)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setLocation({
            lat: latitude,
            lng: longitude,
            address: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
          })
        },
        (error) => {
          console.error("Error getting location:", error)
        },
      )
    }
  }

  const handleCaptionChange = (text: string) => {
    setCaption(text)

    if (text.trim()) {
      const riskAnalysis = AIRiskDetector.analyzeText(text)
      setAnalysis(riskAnalysis)
    } else {
      setAnalysis(null)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedFile || !caption) return

    setIsUploading(true)

    // Simulate upload process
    setTimeout(() => {
      const newReport: HazardReport = {
        id: Date.now().toString(),
        image: previewUrl,
        caption,
        location: location || { lat: 0, lng: 0, address: "Unknown location" },
        riskLevel: analysis?.riskLevel || "low",
        timestamp: new Date(),
        detectedKeywords: analysis?.detectedKeywords || [],
        confidence: analysis?.confidence || 0,
        riskScore: analysis?.riskScore || 0,
        categories: analysis?.categories || [],
        recommendations: analysis?.recommendations || [],
      }

      console.log("[v0] Saving new report:", newReport)

      // Store in localStorage
      const existingReports = JSON.parse(localStorage.getItem("wavewatch-reports") || "[]")
      console.log("[v0] Existing reports before save:", existingReports)

      existingReports.unshift(newReport)
      localStorage.setItem("wavewatch-reports", JSON.stringify(existingReports))

      console.log("[v0] Reports after save:", existingReports)
      console.log("[v0] localStorage content:", localStorage.getItem("wavewatch-reports"))

      setIsUploading(false)
      // Redirect to feed page
      window.location.href = "/feed"
    }, 2000)
  }

  const removeFile = () => {
    setSelectedFile(null)
    setPreviewUrl("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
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

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return "text-green-600"
    if (confidence >= 0.6) return "text-yellow-600"
    return "text-red-600"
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
            <Link href="/feed">
              <Button variant="outline">{t("nav.viewReports")}</Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">{t("upload.title")}</h1>
          <p className="text-muted-foreground">{t("upload.subtitle")}</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-primary" />
              {t("upload.formTitle")}
            </CardTitle>
            <CardDescription>{t("upload.formDesc")}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* File Upload */}
              <div className="space-y-2">
                <Label>{t("upload.photoUpload")}</Label>
                <div
                  className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {previewUrl ? (
                    <div className="relative">
                      <img
                        src={previewUrl || "/placeholder.svg"}
                        alt="Preview"
                        className="max-w-full max-h-64 mx-auto rounded-lg"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="absolute top-2 right-2"
                        onClick={(e) => {
                          e.stopPropagation()
                          removeFile()
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Camera className="h-12 w-12 text-muted-foreground mx-auto" />
                      <div>
                        <p className="text-lg font-medium">{t("upload.dropPhoto")}</p>
                        <p className="text-muted-foreground">{t("upload.clickBrowse")}</p>
                      </div>
                    </div>
                  )}
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
              </div>

              {/* Caption */}
              <div className="space-y-2">
                <Label htmlFor="caption">{t("upload.description")}</Label>
                <Textarea
                  id="caption"
                  placeholder={t("upload.descriptionPlaceholder")}
                  value={caption}
                  onChange={(e) => handleCaptionChange(e.target.value)}
                  className="min-h-24"
                  required
                />
              </div>

              {/* Enhanced AI Analysis Results */}
              {analysis && (
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Brain className="h-4 w-4" />
                    {t("upload.aiAnalysis")}
                  </Label>
                  <div className="p-4 bg-muted/30 rounded-lg space-y-4">
                    {/* Risk Level and Confidence */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{t("upload.riskLevel")}</span>
                        <Badge className={getRiskLevelColor(analysis.riskLevel)}>
                          {t(`common.${analysis.riskLevel}`)} {t("common.risk")}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        <span className={`text-sm font-medium ${getConfidenceColor(analysis.confidence)}`}>
                          {Math.round(analysis.confidence * 100)}% confidence
                        </span>
                      </div>
                    </div>

                    {/* Confidence Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Analysis Confidence</span>
                        <span>{Math.round(analysis.confidence * 100)}%</span>
                      </div>
                      <Progress value={analysis.confidence * 100} className="h-2" />
                    </div>

                    {/* Detected Keywords */}
                    {analysis.detectedKeywords.length > 0 && (
                      <div>
                        <span className="text-sm font-medium">{t("upload.detectedKeywords")}</span>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {analysis.detectedKeywords.map((keyword: string, index: number) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {keyword}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Risk Categories */}
                    {analysis.categories.length > 0 && (
                      <div>
                        <span className="text-sm font-medium">Risk Categories:</span>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {analysis.categories.map((category: string, index: number) => (
                            <Badge key={index} variant="outline" className="text-xs capitalize">
                              {category}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Risk Score */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">Risk Score:</span>
                      <span className="text-sm text-muted-foreground">{analysis.riskScore.toFixed(1)}/30</span>
                    </div>

                    {/* Recommendations */}
                    {analysis.recommendations.length > 0 && (
                      <div>
                        <span className="text-sm font-medium">Recommendations:</span>
                        <ul className="mt-2 space-y-1">
                          {analysis.recommendations.map((rec: string, index: number) => (
                            <li key={index} className="text-xs text-muted-foreground flex items-start gap-2">
                              <span className="text-primary">•</span>
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Location */}
              <div className="space-y-2">
                <Label>{t("upload.location")}</Label>
                <div className="flex gap-2">
                  <Input
                    value={location?.address || ""}
                    placeholder={t("upload.locationPlaceholder")}
                    readOnly
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={getCurrentLocation}
                    className="shrink-0 bg-transparent"
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    {t("upload.getLocation")}
                  </Button>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90"
                disabled={!selectedFile || !caption || isUploading}
              >
                {isUploading ? (
                  <>
                    <Upload className="mr-2 h-4 w-4 animate-spin" />
                    {t("upload.uploading")}
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 h-4 w-4" />
                    {t("upload.submit")}
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
