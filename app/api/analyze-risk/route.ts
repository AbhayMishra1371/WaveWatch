import { type NextRequest, NextResponse } from "next/server"
import { AIRiskDetector } from "@/lib/ai-risk-detector"

export async function POST(request: NextRequest) {
  try {
    const { text, imageData } = await request.json()

    if (!text && !imageData) {
      return NextResponse.json({ error: "Text or image data required" }, { status: 400 })
    }

    let textAnalysis = null
    let imageAnalysis = null

    if (text) {
      textAnalysis = AIRiskDetector.analyzeText(text)
    }

    if (imageData) {
      imageAnalysis = await AIRiskDetector.analyzeImage(imageData)
    }

    const finalAnalysis = textAnalysis ? AIRiskDetector.combineAnalyses(textAnalysis, imageAnalysis) : imageAnalysis

    return NextResponse.json(finalAnalysis)
  } catch (error) {
    console.error("Risk analysis error:", error)
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 })
  }
}
