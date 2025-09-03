"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Lightbulb,
  Stethoscope,
  CheckCircle,
  XCircle,
  RotateCcw,
  FileText,
  User,
  Calendar,
  AlertCircle,
  Clock,
  Pill,
  Clipboard,
  ChevronRight,
  Brain,
  BarChart3,
  Layers,
  Gauge,
  Hourglass,
  Sparkles,
  Home,
  Syringe,
} from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

// Örnek senaryo verisi
// const scenarios = [
//   {
//     id: 1,
//     title: "Göğüs Ağrısı Vakası",
//     description: "45 yaşında erkek hasta acil servise göğüs ağrısı şikayeti ile başvurdu.",
//     details:
//       "Hasta 2 saat önce başlayan, sol kola yayılan şiddetli göğüs ağrısı tarif ediyor. Ağrı sıkıştırıcı tarzda ve nefes almakla artmıyor. Hasta sigara içiyor ve hipertansiyon öyküsü var.",
//     patientInfo: {
//       age: 45,
//       gender: "Erkek",
//       admissionTime: "08:45",
//       medicalHistory: "Hipertansiyon (5 yıldır), Sigara (20 yıldır günde 1 paket)",
//       medications: ["Enalapril 10mg 1x1", "ASA 100mg 1x1"],
//       allergies: "Bilinen alerji yok",
//       occupation: "Ofis çalışanı",
//       familyHistory: "Baba: MI (62 yaşında), Anne: Hipertansiyon",
//     },
//     vitals: {
//       Nabız: "95/dk",
//       Tansiyon: "150/90 mmHg",
//       Solunum: "18/dk",
//       Ateş: "36.8°C",
//       SpO2: "%98",
//       EKG: "ST elevasyonu (V1-V4)",
//     },
//     labResults: {
//       "Troponin I": "0.8 ng/mL (↑)",
//       "CK-MB": "12 ng/mL (↑)",
//       WBC: "11.2 x10^9/L (↑)",
//       Hemoglobin: "14.5 g/dL",
//       Platelet: "230 x10^9/L",
//       Glucose: "110 mg/dL (↑)",
//       Creatinine: "0.9 mg/dL",
//     },
//     hints: [
//       "Hastanın yaşı ve risk faktörlerini değerlendirin",
//       "Ağrının karakteri ve yayılımı önemli",
//       "EKG'deki ST elevasyonu miyokard hasarını gösterebilir",
//       "Kardiyak enzim yüksekliği miyokard hasarını destekler",
//       "Acil koroner anjiyografi düşünülmeli",
//     ],
//     correctDiagnosis: "Miyokard İnfarktüsü",
//     difficulty: "Orta",
//     differentialDiagnoses: ["Unstable Angina", "Aort Diseksiyonu", "Pulmoner Emboli", "Perikardit"],
//     recommendedActions: [
//       "Acil koroner anjiyografi",
//       "Antitrombotik tedavi başlanması",
//       "Ağrı kontrolü",
//       "Kardiyoloji konsültasyonu",
//     ],
//   },
// ]

export default function ClinicalSimulation() {
  // const [currentScenario] = useState(scenarios[0])
  const [currentCase, setCurrentCase] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [hintsUsed, setHintsUsed] = useState<number[]>([])
  const [diagnosis, setDiagnosis] = useState("")
  const [reasoning, setReasoning] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [activeTab, setActiveTab] = useState("vaka")
  const [animateProgress, setAnimateProgress] = useState(0)
  const [showLabResults, setShowLabResults] = useState(false)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [timerActive, setTimerActive] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  // Scroll animation effect
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-up")
        }
      })
    }, observerOptions)

    // Observe all elements with animate-on-scroll class
    const animateElements = document.querySelectorAll(".animate-on-scroll")
    animateElements.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (timerActive) {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [timerActive])

  useEffect(() => {
    const targetProgress = submitted ? 100 : (hintsUsed.length / currentCase?.patient?.hints?.length) * 50
    const animationSpeed = 2

    const animationInterval = setInterval(() => {
      setAnimateProgress((prev) => {
        if (Math.abs(prev - targetProgress) < animationSpeed) {
          clearInterval(animationInterval)
          return targetProgress
        }
        return prev < targetProgress ? prev + animationSpeed : prev - animationSpeed
      })
    }, 20)

    return () => clearInterval(animationInterval)
  }, [hintsUsed.length, submitted, currentCase?.patient?.hints?.length])

  const showHint = (hintIndex: number) => {
    if (!hintsUsed.includes(hintIndex)) {
      setHintsUsed([...hintsUsed, hintIndex])
    }
  }

  // const submitDiagnosis = () => {
  //   const correct =
  //     diagnosis.toLowerCase().includes("miyokard") ||
  //     diagnosis.toLowerCase().includes("infarktüs") ||
  //     diagnosis.toLowerCase().includes("kalp krizi")
  //   setIsCorrect(correct)
  //   setSubmitted(true)
  //   setTimerActive(false)
  //   setActiveTab("sonuc")
  // }

  const resetScenario = () => {
    setHintsUsed([])
    setDiagnosis("")
    setReasoning("")
    setSubmitted(false)
    setIsCorrect(null)
    setActiveTab("vaka")
    setAnimateProgress(0)
    setShowLabResults(false)
    setElapsedTime(0)
    setTimerActive(true)

    // Yeni vaka getir
    const fetchNewCase = async () => {
      try {
        setLoading(true)
        const response = await fetch("https://test.okan.pro/get-case")
        const data = await response.json()

        if (data.success) {
          setCurrentCase(data)
        }
      } catch (err) {
        setError("Yeni vaka yüklenirken hata oluştu")
      } finally {
        setLoading(false)
      }
    }

    fetchNewCase()
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const calculateScore = () => {
    // Baz puan
    let score = isCorrect ? 100 : 0

    // İpucu kullanımına göre puan düşürme
    score -= hintsUsed.length * 10

    // Süreye göre puan düşürme (5 dakikadan sonra her dakika için -5 puan)
    const timeDeduction = Math.max(0, Math.floor((elapsedTime - 300) / 60) * 5)
    score -= timeDeduction

    // Minimum 0 puan
    return Math.max(0, score)
  }

  const getScoreGrade = () => {
    const score = calculateScore()
    if (score >= 90) return { grade: "A+", color: "text-emerald-500" }
    if (score >= 80) return { grade: "A", color: "text-emerald-500" }
    if (score >= 70) return { grade: "B+", color: "text-green-500" }
    if (score >= 60) return { grade: "B", color: "text-green-500" }
    if (score >= 50) return { grade: "C+", color: "text-yellow-500" }
    if (score >= 40) return { grade: "C", color: "text-yellow-500" }
    if (score >= 30) return { grade: "D+", color: "text-orange-500" }
    if (score >= 20) return { grade: "D", color: "text-orange-500" }
    return { grade: "F", color: "text-red-500" }
  }

  useEffect(() => {
    const fetchCase = async () => {
      try {
        setLoading(true)
        const response = await fetch("https://test.okan.pro/get-case")
        const data = await response.json()

        if (data.success) {
          setCurrentCase(data)
        } else {
          setError("Vaka yüklenirken hata oluştu")
        }
      } catch (err) {
        setError("API bağlantı hatası")
      } finally {
        setLoading(false)
      }
    }

    fetchCase()
  }, [])

  const submitDiagnosis = async () => {
    if (!currentCase) return

    try {
      setIsLoading(true)
      const response = await fetch("https://test.okan.pro/check-diagnosis", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          diagnosis: diagnosis,
          patientId: currentCase.patientId,
        }),
      })

      const result = await response.json()
      setIsCorrect(result.correct || false)
      setSubmitted(true)
      setTimerActive(false)
      setActiveTab("sonuc")
    } catch (err) {
      setError("Teşhis gönderilirken hata oluştu")
    } finally {
      setIsLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-900 via-teal-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-cyan-400 mx-auto"></div>
          <p className="text-white text-lg">Vaka yükleniyor...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-900 via-teal-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <AlertCircle className="h-16 w-16 text-red-400 mx-auto" />
          <p className="text-white text-lg">{error}</p>
          <Button onClick={() => window.location.reload()} className="bg-cyan-500 hover:bg-cyan-600">
            Tekrar Dene
          </Button>
        </div>
      </div>
    )
  }

  if (!currentCase) return null

  const vitals = {
    CRP: currentCase.patient.crp ? currentCase.patient.crp + " mg/L" : "Bilgi yok",
    HbA1c: currentCase.patient.hba1c ? currentCase.patient.hba1c + "%" : "Bilgi yok",
    Cinsiyet: currentCase.patient.cinsiyet || "Bilgi yok",
    Yaş: currentCase.patient.yas || "Bilgi yok",
    Uyruk: currentCase.patient.uyruk || "Bilgi yok",
    Epikriz: currentCase.patient.epikriz || "Bilgi yok",
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-900 via-teal-900 to-indigo-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-8 animate-on-scroll animate-fade-up">
          <Link href="/">
            <Button variant="ghost" className="text-white hover:bg-white/10">
              <Home className="h-4 w-4 mr-2" />
              Ana Sayfa
            </Button>
          </Link>

          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-400/30 rounded-lg blur-md"></div>
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 p-2 rounded-lg animate-float border border-gray-700">
                <img src="/agrotech-logo.png" alt="AGROTECH Logo" className="h-18 w-[81px] object-contain" />
              </div>
            </div>
            <span className="text-lg font-bold text-white">OpenHIS</span>
          </div>
        </div>

        {/* Header */}
        <div className="text-center space-y-3 mb-8 animate-on-scroll animate-fade-up animate-delay-200">
          <div className="inline-flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full blur-xl bg-cyan-400/30 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-cyan-500 to-teal-500 p-4 rounded-full shadow-xl border border-cyan-400/50 animate-float">
                <Stethoscope className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-200 via-teal-100 to-white mt-4">
              Klinik Simülasyon Platformu
            </h1>
            <p className="text-cyan-100/80 max-w-2xl mx-auto text-lg">
              Gerçekçi vakalar üzerinde teşhis becerilerinizi geliştirin ve klinik karar verme yeteneğinizi güçlendirin
            </p>
          </div>

          {/* Üst Bilgi Paneli */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="bg-white/10 backdrop-blur-lg border-cyan-500/20 shadow-lg shadow-cyan-900/20 text-white animate-on-scroll animate-fade-up animate-delay-300">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-cyan-500 to-teal-500 p-2 rounded-lg shadow-inner">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-cyan-200">Geçen Süre</p>
                    <p className="text-xl font-mono font-semibold">{formatTime(elapsedTime)}</p>
                  </div>
                </div>
                <div className="h-10 w-10 rounded-full bg-cyan-900/50 flex items-center justify-center">
                  <Hourglass className="h-5 w-5 text-cyan-300" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-lg border-cyan-500/20 shadow-lg shadow-cyan-900/20 text-white animate-on-scroll animate-fade-up animate-delay-400">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-amber-500 to-orange-500 p-2 rounded-lg shadow-inner">
                    <Lightbulb className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-cyan-200">Kullanılan İpucu</p>
                    <p className="text-xl font-mono font-semibold">
                      {hintsUsed.length}/{currentCase?.patient?.hints?.length}
                    </p>
                  </div>
                </div>
                <div className="h-10 w-10 rounded-full bg-cyan-900/50 flex items-center justify-center">
                  <Brain className="h-5 w-5 text-amber-300" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-lg border-cyan-500/20 shadow-lg shadow-cyan-900/20 text-white animate-on-scroll animate-fade-up animate-delay-500">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-purple-500 to-indigo-500 p-2 rounded-lg shadow-inner">
                    <Gauge className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-cyan-200">Zorluk Seviyesi</p>
                    <div className="flex items-center gap-1">
                      {["Kolay", "Orta", "Zor"].map((level, i) => (
                        <div
                          key={i}
                          className={cn("h-2 w-8 rounded-full transition-all duration-500", "bg-gray-600")}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="h-10 w-10 rounded-full bg-cyan-900/50 flex items-center justify-center">
                  <BarChart3 className="h-5 w-5 text-purple-300" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Ana İçerik */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Sol Panel - Hasta Bilgileri */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="bg-white/10 backdrop-blur-lg border-cyan-500/20 shadow-lg shadow-cyan-900/20 overflow-hidden animate-on-scroll animate-fade-left">
                <CardHeader className="bg-gradient-to-r from-cyan-800/80 to-teal-800/80 border-b border-cyan-500/20 p-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white flex items-center gap-2">
                      <User className="h-5 w-5 text-cyan-300" />
                      <span>Hasta Bilgileri</span>
                    </CardTitle>
                    <Badge
                      className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-none"
                      variant="outline"
                    >
                      Vaka #{currentCase.patientId}
                    </Badge>
                  </div>
                  <CardDescription className="text-cyan-100">{"Klinik Vaka #" + currentCase.patientId}</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="p-5 bg-gradient-to-b from-cyan-900/40 to-transparent">
                    <div className="flex items-center gap-4 mb-4">
                      <Avatar className="h-16 w-16 border-2 border-cyan-400/30 shadow-lg">
                        <AvatarFallback className="bg-gradient-to-br from-cyan-700 to-teal-700 text-white text-xl">
                          {currentCase.patient.cinsiyet === "Erkek" ? "E" : "K"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-lg font-semibold text-white">Hasta #{currentCase.patientId}</h3>
                        <div className="flex items-center gap-3 text-cyan-100">
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            <span className="text-sm">{currentCase.patient.yas || "Bilgi yok"} yaş</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span className="text-sm">{currentCase.patient.cinsiyet}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                        <div className="text-xs text-cyan-300 mb-1 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Başvuru Saati
                        </div>
                        <div className="font-medium text-white">{currentCase.patient.basvuruSaati || "Bilgi yok"}</div>
                      </div>
                      <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                        <div className="text-xs text-cyan-300 mb-1 flex items-center gap-1">
                          <User className="h-3 w-3" />
                          Meslek
                        </div>
                        <div className="font-medium text-white">{currentCase.patient.meslek || "Bilgi yok"}</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                        <div className="text-xs text-cyan-300 mb-1 flex items-center gap-1">
                          <FileText className="h-3 w-3" />
                          Özgeçmiş
                        </div>
                        <div className="text-sm text-white">{currentCase.patient.soyGecmis}</div>
                      </div>

                      <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                        <div className="text-xs text-cyan-300 mb-1 flex items-center gap-1">
                          <Pill className="h-3 w-3" />
                          Kullandığı İlaçlar
                        </div>
                        <div className="text-sm text-white">
                          {currentCase.patient.ilaclar ? (
                            currentCase.patient.ilaclar.map((med, i) => (
                              <div key={i} className="flex items-center gap-1">
                                <div className="h-1.5 w-1.5 rounded-full bg-cyan-400"></div>
                                <span>{med}</span>
                              </div>
                            ))
                          ) : (
                            <span>Bilgi yok</span>
                          )}
                        </div>
                      </div>

                      <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                        <div className="text-xs text-cyan-300 mb-1 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" />
                          Alerjiler
                        </div>
                        <div className="text-sm text-white">{currentCase.patient.alerjiler || "Bilgi yok"}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Vital Bulgular */}
            </div>

            {/* Orta ve Sağ Panel */}
            <div className="lg:col-span-2 space-y-6">
              {/* Vaka Bilgileri */}
              <Card className="bg-white/10 backdrop-blur-lg border-cyan-500/20 shadow-lg shadow-cyan-900/20 overflow-hidden animate-on-scroll animate-fade-right">
                <CardHeader className="bg-gradient-to-r from-teal-800/80 to-cyan-800/80 border-b border-teal-500/20 p-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white flex items-center gap-2">
                      <FileText className="h-5 w-5 text-teal-300" />
                      <span>Vaka Bilgileri</span>
                    </CardTitle>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-white hover:bg-white/20 hover:text-white h-8 w-8 p-0"
                          >
                            <AlertCircle className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent
                          className="bg-gray-800 border-2 border-teal-400/50 text-white max-w-xs p-4 shadow-2xl z-50"
                          side="bottom"
                          align="end"
                        >
                          <p className="text-sm leading-relaxed">
                            Bu bölümde hastanın detaylı hikayesi, ayırıcı tanılar ve önerilen işlemler yer almaktadır.
                            Vaka hakkında kapsamlı bilgi edinebilirsiniz.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="w-full bg-gray-900/50 border-b border-cyan-500/20 rounded-none p-0 h-auto">
                      <TabsTrigger
                        value="vaka"
                        className="flex-1 data-[state=active]:bg-cyan-800/30 data-[state=active]:text-white rounded-none border-r border-cyan-500/20 py-3 transition-all duration-300"
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        Vaka Detayı
                      </TabsTrigger>
                      <TabsTrigger
                        value="ipucu"
                        className="flex-1 data-[state=active]:bg-cyan-800/30 data-[state=active]:text-white rounded-none border-r border-cyan-500/20 py-3 transition-all duration-300"
                      >
                        <Lightbulb className="h-4 w-4 mr-2" />
                        İpuçları
                      </TabsTrigger>
                      <TabsTrigger
                        value="teshis"
                        className="flex-1 data-[state=active]:bg-cyan-800/30 data-[state=active]:text-white rounded-none border-r border-cyan-500/20 py-3 transition-all duration-300"
                      >
                        <Stethoscope className="h-4 w-4 mr-2" />
                        Teşhis
                      </TabsTrigger>
                      {submitted && (
                        <TabsTrigger
                          value="sonuc"
                          className="flex-1 data-[state=active]:bg-cyan-800/30 data-[state=active]:text-white rounded-none py-3 transition-all duration-300"
                        >
                          <AlertCircle className="h-4 w-4 mr-2" />
                          Sonuç
                        </TabsTrigger>
                      )}
                    </TabsList>

                    <TabsContent value="vaka" className="p-0 m-0">
                      <div className="relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl"></div>
                        <div className="relative p-6 space-y-4">
                          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 animate-on-scroll animate-fade-up">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-1.5 rounded-md">
                                <FileText className="h-4 w-4 text-white" />
                              </div>
                              <h3 className="font-semibold text-white">Hasta Hikayesi</h3>
                            </div>
                            <p className="text-cyan-100">{currentCase.patient.hikaye}</p>
                            <p className="text-cyan-100 mt-3">{currentCase.patient.bulgu}</p>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {currentCase.patient.ayiriciTanilar && (
                              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 animate-on-scroll animate-fade-up animate-delay-200">
                                <div className="flex items-center gap-2 mb-3">
                                  <div className="bg-gradient-to-br from-amber-500 to-orange-500 p-1.5 rounded-md">
                                    <Clipboard className="h-4 w-4 text-white" />
                                  </div>
                                  <h3 className="font-semibold text-white">Ayırıcı Tanılar</h3>
                                </div>
                                <div className="space-y-2">
                                  {currentCase.patient.ayiriciTanilar.map((diagnosis, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                      <div className="h-1.5 w-1.5 rounded-full bg-amber-400"></div>
                                      <span className="text-cyan-100">{diagnosis}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {currentCase.patient.onerilenIslemler && (
                              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 animate-on-scroll animate-fade-up animate-delay-400">
                                <div className="flex items-center gap-2 mb-3">
                                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-1.5 rounded-md">
                                    <Syringe className="h-4 w-4 text-white" />
                                  </div>
                                  <h3 className="font-semibold text-white">Önerilen İşlemler</h3>
                                </div>
                                <div className="space-y-2">
                                  {currentCase.patient.onerilenIslemler.map((action, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                      <div className="h-1.5 w-1.5 rounded-full bg-purple-400"></div>
                                      <span className="text-cyan-100">{action}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 animate-on-scroll animate-fade-up animate-delay-600">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-1.5 rounded-md">
                                <FileText className="h-4 w-4 text-white" />
                              </div>
                              <h3 className="font-semibold text-white">Epikriz</h3>
                            </div>
                            <p className="text-cyan-100">{currentCase.patient.epikriz}</p>
                          </div>

                          <div className="flex justify-end mt-4">
                            <Button
                              onClick={() => setActiveTab("ipucu")}
                              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white border-none transition-all duration-300"
                            >
                              <Lightbulb className="h-4 w-4 mr-2" />
                              İpuçlarını Görüntüle
                              <ChevronRight className="h-4 w-4 ml-1" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="ipucu" className="p-0 m-0">
                      <div className="relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl"></div>
                        <div className="relative p-6 space-y-4">
                          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 animate-on-scroll animate-fade-up">
                            <div className="flex items-center gap-2 mb-4">
                              <div className="bg-gradient-to-br from-amber-500 to-orange-500 p-1.5 rounded-md">
                                <Lightbulb className="h-4 w-4 text-white" />
                              </div>
                              <h3 className="font-semibold text-white">İpuçları</h3>
                            </div>

                            <div className="space-y-3">
                              {currentCase?.patient?.hints?.map((hint, index) => (
                                <div key={index} className="transition-all duration-300">
                                  {hintsUsed.includes(index) ? (
                                    <Alert className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 border border-amber-400/50 shadow-lg animate-on-scroll animate-fade-up">
                                      <div className="flex items-start gap-3">
                                        <div className="bg-gradient-to-br from-amber-500 to-orange-500 p-1 rounded-full mt-0.5">
                                          <Sparkles className="h-3.5 w-3.5 text-white" />
                                        </div>
                                        <AlertDescription className="text-amber-50 font-medium">
                                          {hint}
                                        </AlertDescription>
                                      </div>
                                    </Alert>
                                  ) : (
                                    <Button
                                      variant="outline"
                                      className="w-full justify-start border border-amber-500/30 bg-amber-900/20 hover:bg-amber-800/30 text-amber-100 group transition-all duration-300"
                                      onClick={() => showHint(index)}
                                    >
                                      <div className="bg-gradient-to-br from-amber-500 to-orange-500 p-1 rounded-full mr-2 group-hover:from-amber-400 group-hover:to-orange-400 transition-all duration-300">
                                        <Lightbulb className="h-3.5 w-3.5 text-white" />
                                      </div>
                                      <span>İpucu {index + 1}</span>
                                    </Button>
                                  )}
                                </div>
                              ))}
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                              <p className="text-sm text-amber-200/70">
                                <span className="font-medium text-amber-200">{hintsUsed.length}</span>/
                                {currentCase?.patient?.hints?.length} ipucu kullanıldı
                              </p>
                              <div className="w-1/3 bg-amber-900/30 h-1.5 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-500"
                                  style={{
                                    width: `${(hintsUsed.length / currentCase?.patient?.hints?.length) * 100}%`,
                                  }}
                                ></div>
                              </div>
                            </div>
                          </div>

                          <div className="flex justify-between mt-4">
                            <Button
                              onClick={() => setActiveTab("vaka")}
                              variant="outline"
                              className="border-white/10 bg-white/5 text-white hover:bg-white/10 transition-all duration-300"
                            >
                              <FileText className="h-4 w-4 mr-2" />
                              Vaka Detayına Dön
                            </Button>
                            <Button
                              onClick={() => setActiveTab("teshis")}
                              className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white border-none transition-all duration-300"
                            >
                              <Stethoscope className="h-4 w-4 mr-2" />
                              Teşhis Koy
                              <ChevronRight className="h-4 w-4 ml-1" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="teshis" className="p-0 m-0">
                      <div className="relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"></div>
                        <div className="relative p-6 space-y-4">
                          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 animate-on-scroll animate-fade-up">
                            <div className="flex items-center gap-2 mb-4">
                              <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-1.5 rounded-md">
                                <Stethoscope className="h-4 w-4 text-white" />
                              </div>
                              <h3 className="font-semibold text-white">Teşhis ve Değerlendirme</h3>
                            </div>

                            <div className="space-y-4">
                              <div>
                                <Label htmlFor="diagnosis" className="text-cyan-100">
                                  Teşhis
                                </Label>
                                <Input
                                  id="diagnosis"
                                  placeholder="Teşhisinizi yazın..."
                                  value={diagnosis}
                                  onChange={(e) => setDiagnosis(e.target.value)}
                                  disabled={submitted}
                                  className="mt-1 bg-white/5 border-white/10 text-white placeholder:text-white/50 focus:border-cyan-500 transition-all duration-300"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="flex justify-between mt-4">
                            <Button
                              onClick={() => setActiveTab("ipucu")}
                              variant="outline"
                              className="border-white/10 bg-white/5 text-white hover:bg-white/10 transition-all duration-300"
                            >
                              <Lightbulb className="h-4 w-4 mr-2" />
                              İpuçlarına Dön
                            </Button>
                            <Button
                              onClick={submitDiagnosis}
                              disabled={!diagnosis.trim()}
                              className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white border-none transition-all duration-300 glow-on-scroll"
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Teşhisi Gönder
                            </Button>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="sonuc" className="p-0 m-0">
                      <div className="relative">
                        <div
                          className={cn(
                            "absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl",
                            isCorrect ? "bg-green-500/10" : "bg-red-500/10",
                          )}
                        />
                        <div
                          className={cn(
                            "absolute bottom-0 left-0 w-32 h-32 rounded-full blur-3xl",
                            isCorrect ? "bg-emerald-500/10" : "bg-rose-500/10",
                          )}
                        />
                        <div className="relative p-6 space-y-4">
                          <div
                            className={cn(
                              "bg-white/5 backdrop-blur-sm rounded-lg p-6 border shadow-lg animate-on-scroll animate-scale-in",
                              isCorrect
                                ? "border-green-500/30 shadow-green-900/10"
                                : "border-red-500/30 shadow-red-900/10",
                            )}
                          >
                            <div className="flex items-center gap-4 mb-6">
                              {isCorrect ? (
                                <div className="relative">
                                  <div className="absolute inset-0 bg-green-500/20 rounded-full blur-md animate-pulse"></div>
                                  <div className="relative bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-full">
                                    <CheckCircle className="h-8 w-8 text-white" />
                                  </div>
                                </div>
                              ) : (
                                <div className="relative">
                                  <div className="absolute inset-0 bg-red-500/20 rounded-full blur-md animate-pulse"></div>
                                  <div className="relative bg-gradient-to-br from-red-500 to-rose-500 p-3 rounded-full">
                                    <XCircle className="h-8 w-8 text-white" />
                                  </div>
                                </div>
                              )}
                              <div>
                                <h3 className={cn("font-bold text-2xl", isCorrect ? "text-green-300" : "text-red-300")}>
                                  {isCorrect ? "Tebrikler!" : "Tekrar Deneyin"}
                                </h3>
                                <p className="text-white/70">
                                  {isCorrect
                                    ? "Doğru teşhisi başarıyla koydunuz."
                                    : "Teşhisiniz doğru değil. Lütfen tekrar deneyin."}
                                </p>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                              <div
                                className={cn(
                                  "bg-white/5 backdrop-blur-sm rounded-lg p-4 border animate-on-scroll animate-fade-up animate-delay-200",
                                  isCorrect ? "border-green-500/20" : "border-red-500/20",
                                )}
                              >
                                <div className="flex items-center gap-2 mb-3">
                                  <div
                                    className={cn(
                                      "p-1.5 rounded-md",
                                      isCorrect
                                        ? "bg-gradient-to-br from-green-500 to-emerald-500"
                                        : "bg-gradient-to-br from-red-500 to-rose-500",
                                    )}
                                  >
                                    <Stethoscope className="h-4 w-4 text-white" />
                                  </div>
                                  <h4 className="font-semibold text-white">Teşhis Sonucu</h4>
                                </div>

                                <div className="space-y-3">
                                  <div className="flex justify-between items-center">
                                    <span className="text-white/70">Doğru Teşhis:</span>
                                    <Badge
                                      className={cn(
                                        "border-none",
                                        isCorrect ? "bg-green-500/20 text-green-300" : "bg-white/10 text-white",
                                      )}
                                    >
                                      {currentCase?.patient?.tani}
                                    </Badge>
                                  </div>
                                  <Separator className="bg-white/10" />
                                  <div className="flex justify-between items-center">
                                    <span className="text-white/70">Sizin Teşhisiniz:</span>
                                    <Badge
                                      className={cn(
                                        "border-none",
                                        isCorrect ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300",
                                      )}
                                    >
                                      {diagnosis}
                                    </Badge>
                                  </div>
                                  <Separator className="bg-white/10" />
                                </div>
                              </div>

                              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 animate-on-scroll animate-fade-up animate-delay-400">
                                <div className="flex items-center gap-2 mb-3">
                                  <div className="bg-gradient-to-br from-purple-500 to-indigo-500 p-1.5 rounded-md">
                                    <BarChart3 className="h-4 w-4 text-white" />
                                  </div>
                                  <h4 className="font-semibold text-white">Performans Değerlendirmesi</h4>
                                </div>

                                <div className="space-y-3">
                                  <div className="flex justify-between items-center">
                                    <span className="text-white/70">Kullanılan İpucu:</span>
                                    <Badge
                                      className={cn(
                                        "border-none",
                                        hintsUsed.length <= 1
                                          ? "bg-green-500/20 text-green-300"
                                          : hintsUsed.length <= 3
                                            ? "bg-amber-500/20 text-amber-300"
                                            : "bg-red-500/20 text-red-300",
                                      )}
                                    >
                                      {hintsUsed.length}/{currentCase?.patient?.hints?.length}
                                    </Badge>
                                  </div>
                                  <Separator className="bg-white/10" />
                                  <div className="flex justify-between items-center">
                                    <span className="text-white/70">Geçen Süre:</span>
                                    <Badge
                                      className={cn(
                                        "border-none",
                                        elapsedTime < 180
                                          ? "bg-green-500/20 text-green-300"
                                          : elapsedTime < 300
                                            ? "bg-amber-500/20 text-amber-300"
                                            : "bg-red-500/20 text-red-300",
                                      )}
                                    >
                                      {formatTime(elapsedTime)}
                                    </Badge>
                                  </div>
                                  <Separator className="bg-white/10" />
                                  <div className="flex justify-between items-center">
                                    <span className="text-white/70">Toplam Puan:</span>
                                    <div className="flex items-center gap-2">
                                      <Badge
                                        className={cn(
                                          "border-none bg-gradient-to-r",
                                          isCorrect
                                            ? "from-green-500 to-emerald-500 text-white"
                                            : "from-red-500 to-rose-500 text-white",
                                        )}
                                      >
                                        {calculateScore()}
                                      </Badge>
                                      <span className={cn("font-bold", getScoreGrade().color)}>
                                        {getScoreGrade().grade}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {currentCase.patient.ogrenmeNoktalari && (
                                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 animate-on-scroll animate-fade-up animate-delay-600">
                                  <div className="flex items-center gap-2 mb-3">
                                    <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-1.5 rounded-md">
                                      <Layers className="h-4 w-4 text-white" />
                                    </div>
                                    <h4 className="font-semibold text-white">Öğrenme Noktaları</h4>
                                  </div>
                                  <div className="space-y-2">
                                    {currentCase.patient.ogrenmeNoktalari.map((point, index) => (
                                      <div key={index} className="flex items-start gap-2">
                                        <div className="h-5 w-5 flex-shrink-0 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mt-0.5">
                                          <span className="text-white text-xs">{index + 1}</span>
                                        </div>
                                        <p className="text-white/80">{point}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>

                            <div className="flex justify-center mt-6">
                              <Button
                                onClick={resetScenario}
                                className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white border-none transition-all duration-300 glow-on-scroll"
                              >
                                <RotateCcw className="h-4 w-4 mr-2" />
                                Yeni Vaka
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
                <CardFooter className="bg-gray-900/50 border-t border-cyan-500/20 p-4">
                  <div className="w-full">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-cyan-100">Vaka İlerleme</span>
                      <span className="text-xs text-cyan-200/70">{Math.round(animateProgress)}%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-800/50 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full transition-all duration-500"
                        style={{ width: `${animateProgress}%` }}
                      />
                    </div>
                  </div>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
