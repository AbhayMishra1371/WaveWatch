"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Waves, MapPin, Brain, Shield, Users, AlertTriangle, Globe } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/hooks/use-language"

export default function HomePage() {
  const { t, language, setLanguage } = useLanguage()

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Waves className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">WaveWatch</span>
          </div>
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
            <Link href="/login">
              <Button variant="outline">{t("nav.login")}</Button>
            </Link>
            <Link href="/upload">
              <Button className="bg-primary hover:bg-primary/90">{t("nav.reportHazard")}</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10" />
        <div className="container mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-secondary/10 text-secondary-foreground border-secondary/20">
            {t("home.aiPowered")}
          </Badge>
          <h1 className="text-5xl font-bold mb-6 text-balance">{t("home.title")}</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">{t("home.subtitle")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/upload">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <AlertTriangle className="mr-2 h-5 w-5" />
                {t("home.reportHazardBtn")}
              </Button>
            </Link>
            <Link href="/map">
              <Button size="lg" variant="outline">
                <MapPin className="mr-2 h-5 w-5" />
                {t("home.viewMapBtn")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">{t("home.howItWorks")}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{t("home.howItWorksDesc")}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <AlertTriangle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{t("home.reportHazards")}</CardTitle>
                <CardDescription>{t("home.reportHazardsDesc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{t("home.reportHazardsDetail")}</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <Brain className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>{t("home.aiAnalysis")}</CardTitle>
                <CardDescription>{t("home.aiAnalysisDesc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{t("home.aiAnalysisDetail")}</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>{t("home.interactiveMap")}</CardTitle>
                <CardDescription>{t("home.interactiveMapDesc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{t("home.interactiveMapDetail")}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <p className="text-muted-foreground">{t("home.realTimeMonitoring")}</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">AI</div>
              <p className="text-muted-foreground">{t("home.aiPoweredAssessment")}</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">Global</div>
              <p className="text-muted-foreground">{t("home.globalCoverage")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">{t("home.readyToHelp")}</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">{t("home.readyToHelpDesc")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                <Users className="mr-2 h-5 w-5" />
                {t("home.joinCommunity")}
              </Button>
            </Link>
            <Link href="/feed">
              <Button size="lg" variant="outline">
                <Shield className="mr-2 h-5 w-5" />
                {t("home.viewReports")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Waves className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">WaveWatch</span>
          </div>
          <p className="text-muted-foreground mb-4">{t("home.footerDesc")}</p>
          <div className="flex justify-center gap-6 text-sm text-muted-foreground">
            <Link href="/about" className="hover:text-foreground">
              About
            </Link>
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-foreground">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
