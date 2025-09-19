interface RiskKeyword {
  keyword: string
  weight: number
  category: "weather" | "water" | "emergency" | "infrastructure" | "marine"
  languages: {
    en: string
    hi: string
    mr: string
  }
}

interface RiskAnalysis {
  riskLevel: "low" | "medium" | "high"
  confidence: number
  detectedKeywords: string[]
  riskScore: number
  categories: string[]
  recommendations: string[]
}

const RISK_KEYWORDS: RiskKeyword[] = [
  // High Risk Keywords
  {
    keyword: "tsunami",
    weight: 10,
    category: "emergency",
    languages: { en: "tsunami", hi: "सुनामी", mr: "त्सुनामी" },
  },
  {
    keyword: "cyclone",
    weight: 9,
    category: "weather",
    languages: { en: "cyclone", hi: "चक्रवात", mr: "चक्रीवादळ" },
  },
  {
    keyword: "hurricane",
    weight: 9,
    category: "weather",
    languages: { en: "hurricane", hi: "तूफान", mr: "वादळ" },
  },
  {
    keyword: "emergency",
    weight: 8,
    category: "emergency",
    languages: { en: "emergency", hi: "आपातकाल", mr: "आणीबाणी" },
  },
  {
    keyword: "evacuation",
    weight: 8,
    category: "emergency",
    languages: { en: "evacuation", hi: "निकासी", mr: "स्थलांतर" },
  },
  {
    keyword: "dangerous",
    weight: 7,
    category: "emergency",
    languages: { en: "dangerous", hi: "खतरनाक", mr: "धोकादायक" },
  },

  // Medium Risk Keywords
  {
    keyword: "flood",
    weight: 6,
    category: "water",
    languages: { en: "flood", hi: "बाढ़", mr: "पूर" },
  },
  {
    keyword: "high waves",
    weight: 6,
    category: "water",
    languages: { en: "high waves", hi: "ऊंची लहरें", mr: "उंच लाटा" },
  },
  {
    keyword: "storm",
    weight: 5,
    category: "weather",
    languages: { en: "storm", hi: "तूफान", mr: "वादळ" },
  },
  {
    keyword: "rough sea",
    weight: 5,
    category: "water",
    languages: { en: "rough sea", hi: "उफनता समुद्र", mr: "खडबडीत समुद्र" },
  },
  {
    keyword: "warning",
    weight: 5,
    category: "emergency",
    languages: { en: "warning", hi: "चेतावनी", mr: "चेतावणी" },
  },
  {
    keyword: "surge",
    weight: 5,
    category: "water",
    languages: { en: "surge", hi: "लहर", mr: "लाट" },
  },
  {
    keyword: "strong current",
    weight: 4,
    category: "water",
    languages: { en: "strong current", hi: "तेज धारा", mr: "जोरदार प्रवाह" },
  },

  // Low-Medium Risk Keywords
  {
    keyword: "choppy",
    weight: 3,
    category: "water",
    languages: { en: "choppy", hi: "लहरदार", mr: "लहरी" },
  },
  {
    keyword: "windy",
    weight: 3,
    category: "weather",
    languages: { en: "windy", hi: "हवादार", mr: "वाऱ्याळ" },
  },
  {
    keyword: "tide",
    weight: 3,
    category: "water",
    languages: { en: "tide", hi: "ज्वार", mr: "भरती" },
  },
  {
    keyword: "debris",
    weight: 3,
    category: "infrastructure",
    languages: { en: "debris", hi: "मलबा", mr: "ढिगारा" },
  },

  // Positive/Safe Keywords (negative weight)
  {
    keyword: "calm",
    weight: -2,
    category: "water",
    languages: { en: "calm", hi: "शांत", mr: "शांत" },
  },
  {
    keyword: "clear",
    weight: -2,
    category: "weather",
    languages: { en: "clear", hi: "साफ", mr: "स्वच्छ" },
  },
  {
    keyword: "safe",
    weight: -3,
    category: "emergency",
    languages: { en: "safe", hi: "सुरक्षित", mr: "सुरक्षित" },
  },
  {
    keyword: "peaceful",
    weight: -2,
    category: "water",
    languages: { en: "peaceful", hi: "शांतिपूर्ण", mr: "शांतिपूर्ण" },
  },
]

export class AIRiskDetector {
  private static normalizeText(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ")
  }

  private static detectLanguage(text: string): "en" | "hi" | "mr" {
    // Simple language detection based on character sets
    const hindiPattern = /[\u0900-\u097F]/
    const marathiPattern = /[\u0900-\u097F]/

    if (hindiPattern.test(text)) return "hi"
    if (marathiPattern.test(text)) return "mr"
    return "en"
  }

  private static getKeywordMatches(text: string, language: "en" | "hi" | "mr"): RiskKeyword[] {
    const normalizedText = this.normalizeText(text)
    const matches: RiskKeyword[] = []

    RISK_KEYWORDS.forEach((riskKeyword) => {
      const keyword = riskKeyword.languages[language].toLowerCase()
      if (normalizedText.includes(keyword)) {
        matches.push(riskKeyword)
      }
    })

    return matches
  }

  private static calculateRiskScore(matches: RiskKeyword[]): number {
    let totalScore = 0
    const categoryMultipliers: Record<string, number> = {
      emergency: 1.5,
      weather: 1.3,
      water: 1.2,
      marine: 1.1,
      infrastructure: 1.0,
    }

    matches.forEach((match) => {
      const multiplier = categoryMultipliers[match.category] || 1.0
      totalScore += match.weight * multiplier
    })

    return Math.max(0, totalScore) // Ensure non-negative score
  }

  private static determineRiskLevel(score: number): "low" | "medium" | "high" {
    if (score >= 15) return "high"
    if (score >= 8) return "medium"
    return "low"
  }

  private static calculateConfidence(matches: RiskKeyword[], textLength: number): number {
    if (matches.length === 0) return 0.3 // Low confidence for no matches

    const matchStrength = matches.reduce((sum, match) => sum + Math.abs(match.weight), 0)
    const textLengthFactor = Math.min(textLength / 50, 1) // Longer text = higher confidence
    const matchCountFactor = Math.min(matches.length / 3, 1) // More matches = higher confidence

    const baseConfidence = (matchStrength / 30) * textLengthFactor * matchCountFactor
    return Math.min(Math.max(baseConfidence, 0.2), 0.95) // Clamp between 0.2 and 0.95
  }

  private static generateRecommendations(
    riskLevel: "low" | "medium" | "high",
    categories: string[],
    language: "en" | "hi" | "mr",
  ): string[] {
    const recommendations: Record<string, Record<string, string[]>> = {
      high: {
        en: [
          "Avoid the area immediately",
          "Contact local authorities",
          "Follow evacuation procedures if advised",
          "Monitor official weather/marine warnings",
        ],
        hi: [
          "तुरंत इस क्षेत्र से बचें",
          "स्थानीय अधिकारियों से संपर्क करें",
          "यदि सलाह दी जाए तो निकासी प्रक्रिया का पालन करें",
          "आधिकारिक मौसम/समुद्री चेतावनियों की निगरानी करें",
        ],
        mr: [
          "ताबडतोब या भागातून दूर रहा",
          "स्थानिक अधिकाऱ्यांशी संपर्क साधा",
          "सल्ला दिल्यास स्थलांतर प्रक्रियेचे पालन करा",
          "अधिकृत हवामान/समुद्री चेतावण्यांचे निरीक्षण करा",
        ],
      },
      medium: {
        en: [
          "Exercise caution in the area",
          "Monitor conditions closely",
          "Avoid unnecessary marine activities",
          "Stay informed about weather updates",
        ],
        hi: [
          "इस क्षेत्र में सावधानी बरतें",
          "स्थितियों की बारीकी से निगरानी करें",
          "अनावश्यक समुद्री गतिविधियों से बचें",
          "मौसम अपडेट के बारे में जानकारी रखें",
        ],
        mr: [
          "या भागात सावधगिरी बाळगा",
          "परिस्थितीचे बारकाईने निरीक्षण करा",
          "अनावश्यक समुद्री क्रियाकलाप टाळा",
          "हवामान अपडेट्सची माहिती ठेवा",
        ],
      },
      low: {
        en: ["Normal precautions advised", "Continue monitoring conditions", "Follow standard marine safety protocols"],
        hi: [
          "सामान्य सावधानियों की सलाह दी जाती है",
          "स्थितियों की निगरानी जारी रखें",
          "मानक समुद्री सुरक्षा प्रोटोकॉल का पालन करें",
        ],
        mr: ["सामान्य खबरदारीचा सल्ला दिला जातो", "परिस्थितीचे निरीक्षण सुरू ठेवा", "मानक समुद्री सुरक्षा प्रोटोकॉलचे पालन करा"],
      },
    }

    return recommendations[riskLevel][language] || recommendations[riskLevel]["en"]
  }

  public static analyzeText(text: string): RiskAnalysis {
    if (!text || text.trim().length === 0) {
      return {
        riskLevel: "low",
        confidence: 0.1,
        detectedKeywords: [],
        riskScore: 0,
        categories: [],
        recommendations: [],
      }
    }

    const language = this.detectLanguage(text)
    const matches = this.getKeywordMatches(text, language)
    const riskScore = this.calculateRiskScore(matches)
    const riskLevel = this.determineRiskLevel(riskScore)
    const confidence = this.calculateConfidence(matches, text.length)

    const detectedKeywords = matches.map((match) => match.languages[language])
    const categories = [...new Set(matches.map((match) => match.category))]
    const recommendations = this.generateRecommendations(riskLevel, categories, language)

    return {
      riskLevel,
      confidence,
      detectedKeywords,
      riskScore,
      categories,
      recommendations,
    }
  }

  public static analyzeImage(imageData: string): Promise<RiskAnalysis> {
    // Placeholder for future image analysis using AI models
    // This would integrate with services like Google Vision API, AWS Rekognition, etc.
    return Promise.resolve({
      riskLevel: "low",
      confidence: 0.3,
      detectedKeywords: [],
      riskScore: 0,
      categories: [],
      recommendations: ["Image analysis not yet implemented"],
    })
  }

  public static combineAnalyses(textAnalysis: RiskAnalysis, imageAnalysis?: RiskAnalysis): RiskAnalysis {
    if (!imageAnalysis) return textAnalysis

    // Combine text and image analysis results
    const combinedScore = (textAnalysis.riskScore + imageAnalysis.riskScore) / 2
    const combinedConfidence = Math.max(textAnalysis.confidence, imageAnalysis.confidence)
    const combinedKeywords = [...textAnalysis.detectedKeywords, ...imageAnalysis.detectedKeywords]
    const combinedCategories = [...new Set([...textAnalysis.categories, ...imageAnalysis.categories])]

    return {
      riskLevel: this.determineRiskLevel(combinedScore),
      confidence: combinedConfidence,
      detectedKeywords: combinedKeywords,
      riskScore: combinedScore,
      categories: combinedCategories,
      recommendations: textAnalysis.recommendations,
    }
  }
}
