"use client"

import { useState, useEffect } from "react"

type Language = "en" | "hi" | "mr"

interface Translations {
  [key: string]: {
    [key: string]: string
  }
}

const translations: Translations = {
  en: {
    // Navigation
    "nav.login": "Login",
    "nav.reportHazard": "Report Hazard",
    "nav.viewMap": "View Map",
    "nav.viewReports": "View Reports",

    // Homepage
    "home.aiPowered": "AI-Powered Ocean Safety",
    "home.title": "Monitor Ocean Hazards with AI Intelligence",
    "home.subtitle":
      "Report, track, and stay informed about ocean hazards in real-time. Our AI analyzes your reports to assess risk levels and keep communities safe.",
    "home.reportHazardBtn": "Report Hazard",
    "home.viewMapBtn": "View Live Map",
    "home.howItWorks": "How WaveWatch Works",
    "home.howItWorksDesc":
      "Our platform combines community reporting with AI analysis to provide comprehensive ocean hazard monitoring.",
    "home.reportHazards": "Report Hazards",
    "home.reportHazardsDesc": "Upload photos and descriptions of ocean hazards you encounter",
    "home.reportHazardsDetail": "Quick and easy reporting with photo upload and location tagging",
    "home.aiAnalysis": "AI Analysis",
    "home.aiAnalysisDesc": "Our AI analyzes reports to determine risk levels automatically",
    "home.aiAnalysisDetail": 'Advanced NLP detects keywords like "tsunami", "flood", "high waves"',
    "home.interactiveMap": "Interactive Map",
    "home.interactiveMapDesc": "View all hazard reports on a real-time interactive map",
    "home.interactiveMapDetail": "Color-coded markers show risk levels: high, medium, and low",
    "home.realTimeMonitoring": "Real-time Monitoring",
    "home.aiPoweredAssessment": "Powered Risk Assessment",
    "home.globalCoverage": "Ocean Coverage",
    "home.readyToHelp": "Ready to Help Keep Oceans Safe?",
    "home.readyToHelpDesc":
      "Join our community of ocean safety advocates and help protect coastal communities with real-time hazard reporting.",
    "home.joinCommunity": "Join Community",
    "home.viewReports": "View Reports",
    "home.footerDesc": "AI-powered ocean hazard reporting for safer communities",

    // Login translations
    "login.title": "Welcome Back",
    "login.description": "Sign in to your WaveWatch account",
    "login.email": "Email",
    "login.emailPlaceholder": "Enter your email",
    "login.password": "Password",
    "login.passwordPlaceholder": "Enter your password",
    "login.signIn": "Sign In",
    "login.signingIn": "Signing In...",
    "login.or": "or",
    "login.googleSignIn": "Continue with Google",
    "login.noAccount": "Don't have an account?",
    "login.signUp": "Sign up",

    // Register translations
    "register.title": "Create Account",
    "register.description": "Join WaveWatch to report ocean hazards",
    "register.name": "Full Name",
    "register.namePlaceholder": "Enter your full name",
    "register.email": "Email",
    "register.emailPlaceholder": "Enter your email",
    "register.password": "Password",
    "register.passwordPlaceholder": "Create a password",
    "register.confirmPassword": "Confirm Password",
    "register.confirmPasswordPlaceholder": "Confirm your password",
    "register.createAccount": "Create Account",
    "register.creatingAccount": "Creating Account...",
    "register.or": "or",
    "register.googleSignUp": "Sign up with Google",
    "register.hasAccount": "Already have an account?",
    "register.signIn": "Sign in",

    // Upload page
    "upload.title": "Report Ocean Hazard",
    "upload.subtitle": "Help keep communities safe by reporting ocean hazards you encounter",
    "upload.formTitle": "Hazard Report Form",
    "upload.formDesc": "Upload a photo and describe the ocean hazard you've observed",
    "upload.photoUpload": "Photo Upload",
    "upload.dropPhoto": "Drop your photo here",
    "upload.clickBrowse": "or click to browse",
    "upload.description": "Description",
    "upload.descriptionPlaceholder":
      "Describe the ocean hazard you observed (e.g., high waves, flooding, dangerous conditions)...",
    "upload.aiAnalysis": "AI Analysis",
    "upload.detectedKeywords": "Detected Keywords:",
    "upload.riskLevel": "Risk Level:",
    "upload.location": "Location",
    "upload.locationPlaceholder": "Location will be detected automatically",
    "upload.getLocation": "Get Location",
    "upload.submit": "Submit Hazard Report",
    "upload.uploading": "Uploading Report...",

    // Map page
    "map.filterByRisk": "Filter by Risk Level",
    "map.allReports": "All Reports",
    "map.highRisk": "High Risk",
    "map.mediumRisk": "Medium Risk",
    "map.lowRisk": "Low Risk",
    "map.riskLegend": "Risk Level Legend",
    "map.highRiskDesc": "High Risk - Immediate danger",
    "map.mediumRiskDesc": "Medium Risk - Caution advised",
    "map.lowRiskDesc": "Low Risk - Normal conditions",
    "map.hazardReport": "Hazard Report",
    "map.description": "Description",
    "map.detectedKeywords": "Detected Keywords",
    "map.location": "Location",
    "map.reported": "Reported",
    "map.selectReport": "Select a Report",
    "map.selectReportDesc": "Click on a marker on the map to view detailed information about the hazard report.",

    // Feed page
    "feed.title": "Hazard Reports Feed",
    "feed.subtitle": "Latest ocean hazard reports from the community",
    "feed.searchFilter": "Search & Filter",
    "feed.searchPlaceholder": "Search reports...",
    "feed.riskLevel": "Risk Level",
    "feed.sortBy": "Sort By",
    "feed.mostRecent": "Most Recent",
    "feed.mostUpvoted": "Most Upvoted",
    "feed.noReports": "No reports found",
    "feed.noReportsDesc": "Try adjusting your search or filter criteria",
    "feed.beFirst": "Be the first to report an ocean hazard",
    "feed.reports": "reports",

    // Common
    "common.high": "HIGH",
    "common.medium": "MEDIUM",
    "common.low": "LOW",
    "common.risk": "RISK",
    "common.loading": "Loading...",
    "common.error": "Error",
    "common.success": "Success",
  },
  hi: {
    // Navigation
    "nav.login": "लॉगिन",
    "nav.reportHazard": "खतरे की रिपोर्ट करें",
    "nav.viewMap": "मानचित्र देखें",
    "nav.viewReports": "रिपोर्ट देखें",

    // Homepage
    "home.aiPowered": "AI-संचालित समुद्री सुरक्षा",
    "home.title": "AI इंटेलिजेंस के साथ समुद्री खतरों की निगरानी करें",
    "home.subtitle":
      "वास्तविक समय में समुद्री खतरों की रिपोर्ट करें, ट्रैक करें और जानकारी रखें। हमारा AI जोखिम स्तर का आकलन करने और समुदायों को सुरक्षित रखने के लिए आपकी रिपोर्ट का विश्लेषण करता है।",
    "home.reportHazardBtn": "खतरे की रिपोर्ट करें",
    "home.viewMapBtn": "लाइव मानचित्र देखें",
    "home.howItWorks": "WaveWatch कैसे काम करता है",
    "home.howItWorksDesc":
      "हमारा प्लेटफॉर्म व्यापक समुद्री खतरा निगरानी प्रदान करने के लिए सामुदायिक रिपोर्टिंग को AI विश्लेषण के साथ जोड़ता है।",
    "home.reportHazards": "खतरों की रिपोर्ट करें",
    "home.reportHazardsDesc": "आपके सामने आने वाले समुद्री खतरों की तस्वीरें और विवरण अपलोड करें",
    "home.reportHazardsDetail": "फोटो अपलोड और स्थान टैगिंग के साथ त्वरित और आसान रिपोर्टिंग",
    "home.aiAnalysis": "AI विश्लेषण",
    "home.aiAnalysisDesc": "हमारा AI स्वचालित रूप से जोखिम स्तर निर्धारित करने के लिए रिपोर्ट का विश्लेषण करता है",
    "home.aiAnalysisDetail": 'उन्नत NLP "सुनामी", "बाढ़", "ऊंची लहरें" जैसे कीवर्ड का पता लगाता है',
    "home.interactiveMap": "इंटरैक्टिव मानचित्र",
    "home.interactiveMapDesc": "वास्तविक समय के इंटरैक्टिव मानचित्र पर सभी खतरा रिपोर्ट देखें",
    "home.interactiveMapDetail": "रंग-कोडेड मार्कर जोखिम स्तर दिखाते हैं: उच्च, मध्यम और निम्न",
    "home.realTimeMonitoring": "वास्तविक समय निगरानी",
    "home.aiPoweredAssessment": "संचालित जोखिम मूल्यांकन",
    "home.globalCoverage": "समुद्री कवरेज",
    "home.readyToHelp": "समुद्रों को सुरक्षित रखने में मदद करने के लिए तैयार हैं?",
    "home.readyToHelpDesc":
      "समुद्री सुरक्षा अधिवक्ताओं के हमारे समुदाय में शामिल हों और वास्तविक समय खतरा रिपोर्टिंग के साथ तटीय समुदायों की सुरक्षा में मदद करें।",
    "home.joinCommunity": "समुदाय में शामिल हों",
    "home.viewReports": "रिपोर्ट देखें",
    "home.footerDesc": "सुरक्षित समुदायों के लिए AI-संचालित समुद्री खतरा रिपोर्टिंग",

    // Login translations in Hindi
    "login.title": "वापस स्वागत है",
    "login.description": "अपने WaveWatch खाते में साइन इन करें",
    "login.email": "ईमेल",
    "login.emailPlaceholder": "अपना ईमेल दर्ज करें",
    "login.password": "पासवर्ड",
    "login.passwordPlaceholder": "अपना पासवर्ड दर्ज करें",
    "login.signIn": "साइन इन करें",
    "login.signingIn": "साइन इन हो रहा है...",
    "login.or": "या",
    "login.googleSignIn": "Google के साथ जारी रखें",
    "login.noAccount": "खाता नहीं है?",
    "login.signUp": "साइन अप करें",

    // Register translations in Hindi
    "register.title": "खाता बनाएं",
    "register.description": "समुद्री खतरों की रिपोर्ट करने के लिए WaveWatch में शामिल हों",
    "register.name": "पूरा नाम",
    "register.namePlaceholder": "अपना पूरा नाम दर्ज करें",
    "register.email": "ईमेल",
    "register.emailPlaceholder": "अपना ईमेल दर्ज करें",
    "register.password": "पासवर्ड",
    "register.passwordPlaceholder": "एक पासवर्ड बनाएं",
    "register.confirmPassword": "पासवर्ड की पुष्टि करें",
    "register.confirmPasswordPlaceholder": "अपने पासवर्ड की पुष्टि करें",
    "register.createAccount": "खाता बनाएं",
    "register.creatingAccount": "खाता बनाया जा रहा है...",
    "register.or": "या",
    "register.googleSignUp": "Google के साथ साइन अप करें",
    "register.hasAccount": "पहले से खाता है?",
    "register.signIn": "साइन इन करें",

    // Upload page
    "upload.title": "समुद्री खतरे की रिपोर्ट करें",
    "upload.subtitle": "आपके सामने आने वाले समुद्री खतरों की रिपोर्ट करके समुदायों को सुरक्षित रखने में मदद करें",
    "upload.formTitle": "खतरा रिपोर्ट फॉर्म",
    "upload.formDesc": "आपके द्वारा देखे गए समुद्री खतरे की तस्वीर अपलोड करें और उसका वर्णन करें",
    "upload.photoUpload": "फोटो अपलोड",
    "upload.dropPhoto": "अपनी तस्वीर यहाँ छोड़ें",
    "upload.clickBrowse": "या ब्राउज़ करने के लिए क्लिक करें",
    "upload.description": "विवरण",
    "upload.descriptionPlaceholder": "आपके द्वारा देखे गए समुद्री खतरे का वर्णन करें (जैसे ऊंची लहरें, बाढ़, खतरनाक स्थितियां)...",
    "upload.aiAnalysis": "AI विश्लेषण",
    "upload.detectedKeywords": "पहचाने गए कीवर्ड:",
    "upload.riskLevel": "जोखिम स्तर:",
    "upload.location": "स्थान",
    "upload.locationPlaceholder": "स्थान स्वचालित रूप से पहचाना जाएगा",
    "upload.getLocation": "स्थान प्राप्त करें",
    "upload.submit": "खतरा रिपोर्ट सबमिट करें",
    "upload.uploading": "रिपोर्ट अपलोड हो रही है...",

    // Map page
    "map.filterByRisk": "जोखिम स्तर के अनुसार फ़िल्टर करें",
    "map.allReports": "सभी रिपोर्ट",
    "map.highRisk": "उच्च जोखिम",
    "map.mediumRisk": "मध्यम जोखिम",
    "map.lowRisk": "कम जोखिम",
    "map.riskLegend": "जोखिम स्तर लेजेंड",
    "map.highRiskDesc": "उच्च जोखिम - तत्काल खतरा",
    "map.mediumRiskDesc": "मध्यम जोखिम - सावधानी की सलाह",
    "map.lowRiskDesc": "कम जोखिम - सामान्य स्थितियां",
    "map.hazardReport": "खतरा रिपोर्ट",
    "map.description": "विवरण",
    "map.detectedKeywords": "पहचाने गए कीवर्ड",
    "map.location": "स्थान",
    "map.reported": "रिपोर्ट किया गया",
    "map.selectReport": "एक रिपोर्ट चुनें",
    "map.selectReportDesc": "खतरा रिपोर्ट के बारे में विस्तृत जानकारी देखने के लिए मानचित्र पर एक मार्कर पर क्लिक करें।",

    // Feed page
    "feed.title": "खतरा रिपोर्ट फीड",
    "feed.subtitle": "समुदाय से नवीनतम समुद्री खतरा रिपोर्ट",
    "feed.searchFilter": "खोज और फ़िल्टर",
    "feed.searchPlaceholder": "रिपोर्ट खोजें...",
    "feed.riskLevel": "जोखिम स्तर",
    "feed.sortBy": "इसके अनुसार क्रमबद्ध करें",
    "feed.mostRecent": "सबसे हाल की",
    "feed.mostUpvoted": "सबसे अधिक अपवोट",
    "feed.noReports": "कोई रिपोर्ट नहीं मिली",
    "feed.noReportsDesc": "अपनी खोज या फ़िल्टर मानदंड को समायोजित करने का प्रयास करें",
    "feed.beFirst": "समुद्री खतरे की रिपोर्ट करने वाले पहले व्यक्ति बनें",
    "feed.reports": "रिपोर्ट",

    // Common
    "common.high": "उच्च",
    "common.medium": "मध्यम",
    "common.low": "कम",
    "common.risk": "जोखिम",
    "common.loading": "लोड हो रहा है...",
    "common.error": "त्रुटि",
    "common.success": "सफलता",
  },
  mr: {
    // Navigation
    "nav.login": "लॉगिन",
    "nav.reportHazard": "धोक्याची तक्रार करा",
    "nav.viewMap": "नकाशा पहा",
    "nav.viewReports": "अहवाल पहा",

    // Homepage
    "home.aiPowered": "AI-चालित समुद्री सुरक्षा",
    "home.title": "AI बुद्धिमत्तेसह समुद्री धोक्यांचे निरीक्षण करा",
    "home.subtitle":
      "वास्तविक वेळेत समुद्री धोक्यांची तक्रार करा, ट्रॅक करा आणि माहिती ठेवा. आमचे AI जोखीम पातळीचे मूल्यांकन करण्यासाठी आणि समुदायांना सुरक्षित ठेवण्यासाठी तुमच्या अहवालांचे विश्लेषण करते.",
    "home.reportHazardBtn": "धोक्याची तक्रार करा",
    "home.viewMapBtn": "थेट नकाशा पहा",
    "home.howItWorks": "WaveWatch कसे कार्य करते",
    "home.howItWorksDesc":
      "आमचे प्लॅटफॉर्म सर्वसमावेशक समुद्री धोका निरीक्षण प्रदान करण्यासाठी सामुदायिक अहवाल AI विश्लेषणासह एकत्र करते.",
    "home.reportHazards": "धोक्यांची तक्रार करा",
    "home.reportHazardsDesc": "तुम्हाला आलेल्या समुद्री धोक्यांचे फोटो आणि वर्णन अपलोड करा",
    "home.reportHazardsDetail": "फोटो अपलोड आणि स्थान टॅगिंगसह जलद आणि सोपी तक्रार",
    "home.aiAnalysis": "AI विश्लेषण",
    "home.aiAnalysisDesc": "आमचे AI आपोआप जोखीम पातळी निर्धारित करण्यासाठी अहवालांचे विश्लेषण करते",
    "home.aiAnalysisDetail": 'प्रगत NLP "त्सुनामी", "पूर", "उंच लाटा" सारखे कीवर्ड शोधते',
    "home.interactiveMap": "परस्परसंवादी नकाशा",
    "home.interactiveMapDesc": "वास्तविक वेळेच्या परस्परसंवादी नकाशावर सर्व धोका अहवाल पहा",
    "home.interactiveMapDetail": "रंग-कोडेड मार्कर जोखीम पातळी दर्शवतात: उच्च, मध्यम आणि कमी",
    "home.realTimeMonitoring": "वास्तविक वेळ निरीक्षण",
    "home.aiPoweredAssessment": "चालित जोखीम मूल्यांकन",
    "home.globalCoverage": "समुद्री कव्हरेज",
    "home.readyToHelp": "समुद्र सुरक्षित ठेवण्यास मदत करण्यास तयार आहात?",
    "home.readyToHelpDesc":
      "समुद्री सुरक्षा वकिलांच्या आमच्या समुदायात सामील व्हा आणि वास्तविक वेळ धोका तक्रारीसह किनारी समुदायांचे संरक्षण करण्यास मदत करा.",
    "home.joinCommunity": "समुदायात सामील व्हा",
    "home.viewReports": "अहवाल पहा",
    "home.footerDesc": "सुरक्षित समुदायांसाठी AI-चालित समुद्री धोका तक्रार",

    // Login translations in Marathi
    "login.title": "परत स्वागत",
    "login.description": "तुमच्या WaveWatch खात्यात साइन इन करा",
    "login.email": "ईमेल",
    "login.emailPlaceholder": "तुमचा ईमेल टाका",
    "login.password": "पासवर्ड",
    "login.passwordPlaceholder": "तुमचा पासवर्ड टाका",
    "login.signIn": "साइन इन करा",
    "login.signingIn": "साइन इन होत आहे...",
    "login.or": "किंवा",
    "login.googleSignIn": "Google सह सुरू करा",
    "login.noAccount": "खाते नाही?",
    "login.signUp": "साइन अप करा",

    // Register translations in Marathi
    "register.title": "खाते तयार करा",
    "register.description": "समुद्री धोक्यांची तक्रार करण्यासाठी WaveWatch मध्ये सामील व्हा",
    "register.name": "पूर्ण नाव",
    "register.namePlaceholder": "तुमचे पूर्ण नाव टाका",
    "register.email": "ईमेल",
    "register.emailPlaceholder": "तुमचा ईमेल टाका",
    "register.password": "पासवर्ड",
    "register.passwordPlaceholder": "पासवर्ड तयार करा",
    "register.confirmPassword": "पासवर्डची पुष्टी करा",
    "register.confirmPasswordPlaceholder": "तुमच्या पासवर्डची पुष्टी करा",
    "register.createAccount": "खाते तयार करा",
    "register.creatingAccount": "खाते तयार होत आहे...",
    "register.or": "किंवा",
    "register.googleSignUp": "Google सह साइन अप करा",
    "register.hasAccount": "आधीच खाते आहे?",
    "register.signIn": "साइन इन करा",

    // Upload page
    "upload.title": "समुद्री धोक्याची तक्रार करा",
    "upload.subtitle": "तुम्हाला आलेल्या समुद्री धोक्यांची तक्रार करून समुदायांना सुरक्षित ठेवण्यास मदत करा",
    "upload.formTitle": "धोका तक्रार फॉर्म",
    "upload.formDesc": "तुम्ही पाहिलेल्या समुद्री धोक्याचा फोटो अपलोड करा आणि त्याचे वर्णन करा",
    "upload.photoUpload": "फोटो अपलोड",
    "upload.dropPhoto": "तुमचा फोटो इथे टाका",
    "upload.clickBrowse": "किंवा ब्राउझ करण्यासाठी क्लिक करा",
    "upload.description": "वर्णन",
    "upload.descriptionPlaceholder": "तुम्ही पाहिलेल्या समुद्री धोक्याचे वर्णन करा (उदा. उंच लाटा, पूर, धोकादायक परिस्थिती)...",
    "upload.aiAnalysis": "AI विश्लेषण",
    "upload.detectedKeywords": "शोधलेले कीवर्ड:",
    "upload.riskLevel": "जोखीम पातळी:",
    "upload.location": "स्थान",
    "upload.locationPlaceholder": "स्थान आपोआप शोधले जाईल",
    "upload.getLocation": "स्थान मिळवा",
    "upload.submit": "धोका तक्रार सबमिट करा",
    "upload.uploading": "तक्रार अपलोड होत आहे...",

    // Map page
    "map.filterByRisk": "जोखीम पातळीनुसार फिल्टर करा",
    "map.allReports": "सर्व अहवाल",
    "map.highRisk": "उच्च जोखीम",
    "map.mediumRisk": "मध्यम जोखीम",
    "map.lowRisk": "कमी जोखीम",
    "map.riskLegend": "जोखीम पातळी लेजेंड",
    "map.highRiskDesc": "उच्च जोखीम - तत्काळ धोका",
    "map.mediumRiskDesc": "मध्यम जोखीम - सावधगिरीचा सल्ला",
    "map.lowRiskDesc": "कमी जोखीम - सामान्य परिस्थिती",
    "map.hazardReport": "धोका अहवाल",
    "map.description": "वर्णन",
    "map.detectedKeywords": "शोधलेले कीवर्ड",
    "map.location": "स्थान",
    "map.reported": "तक्रार केली",
    "map.selectReport": "अहवाल निवडा",
    "map.selectReportDesc": "धोका अहवालाबद्दल तपशीलवार माहिती पाहण्यासाठी नकाशावरील मार्करवर क्लिक करा.",

    // Feed page
    "feed.title": "धोका अहवाल फीड",
    "feed.subtitle": "समुदायाकडून नवीनतम समुद्री धोका अहवाल",
    "feed.searchFilter": "शोध आणि फिल्टर",
    "feed.searchPlaceholder": "अहवाल शोधा...",
    "feed.riskLevel": "जोखीम पातळी",
    "feed.sortBy": "यानुसार क्रमवारी लावा",
    "feed.mostRecent": "सर्वात अलीकडील",
    "feed.mostUpvoted": "सर्वात जास्त अपवोट",
    "feed.noReports": "कोणतेही अहवाल सापडले नाहीत",
    "feed.noReportsDesc": "तुमचे शोध किंवा फिल्टर निकष समायोजित करण्याचा प्रयत्न करा",
    "feed.beFirst": "समुद्री धोक्याची तक्रार करणारे पहिले व्हा",
    "feed.reports": "अहवाल",

    // Common
    "common.high": "उच्च",
    "common.medium": "मध्यम",
    "common.low": "कमी",
    "common.risk": "जोखीम",
    "common.loading": "लोड होत आहे...",
    "common.error": "त्रुटी",
    "common.success": "यश",
  },
}

export function useLanguage() {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("wavewatch-language") as Language
    if (savedLanguage && ["en", "hi", "mr"].includes(savedLanguage)) {
      setLanguage(savedLanguage)
    }
  }, [])

  const changeLanguage = (newLanguage: string) => {
    const lang = newLanguage as Language
    setLanguage(lang)
    localStorage.setItem("wavewatch-language", lang)
  }

  const t = (key: string): string => {
    return translations[language]?.[key] || translations.en[key] || key
  }

  return {
    language,
    setLanguage: changeLanguage,
    t,
  }
}
