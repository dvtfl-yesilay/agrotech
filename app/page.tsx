"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Stethoscope,
  Brain,
  Users,
  Target,
  CheckCircle,
  Star,
  ArrowRight,
  Play,
  Menu,
  X,
  BarChart3,
  Shield,
  Globe,
  BookOpen,
  Clock,
  Heart,
  MessageSquare,
  Sparkles,
  Crown,
  Infinity,
  Rocket,
  ChevronDown,
  Zap,
  Award,
  TrendingUp,
  Activity,
} from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

// Loading Component
const LoadingScreen = () => {
  const [progress, setProgress] = useState(0)
  const [loadingText, setLoadingText] = useState("Başlatılıyor...")

  useEffect(() => {
    const texts = ["Başlatılıyor...", "AI Modelleri Yükleniyor...", "Klinik Vakalar Hazırlanıyor...", "Platform Hazır!"]

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2
      })
    }, 50)

    const textInterval = setInterval(() => {
      setLoadingText((prev) => {
        const currentIndex = texts.indexOf(prev)
        return texts[(currentIndex + 1) % texts.length]
      })
    }, 800)

    return () => {
      clearInterval(progressInterval)
      clearInterval(textInterval)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-emerald-400/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}

        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Main Loading Content */}
      <div className="relative z-10 text-center space-y-8 max-w-md mx-auto px-6">
        {/* Logo with Advanced Animation */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl blur-2xl opacity-60 animate-pulse scale-110"></div>
          <div className="relative bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-8 rounded-2xl shadow-2xl border border-emerald-400/30 backdrop-blur-sm">
            <div className="relative flex items-center justify-center">
              <img
                src="/agrotech-logo.png"
                alt="AGROTECH Logo"
                className="h-20 w-[432px] animate-bounce object-contain"
              />
              <div className="absolute inset-0 bg-white/20 rounded-lg blur-xl animate-ping"></div>
            </div>
          </div>
        </div>

        {/* Brand Name with Gradient Animation */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
            OpenHIS
          </h1>
          <p className="text-emerald-200/80 text-lg font-medium">AI Medical Training</p>
        </div>

        {/* Advanced Progress Bar */}
        <div className="space-y-4">
          <div className="relative">
            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm border border-white/20">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 rounded-full transition-all duration-300 ease-out relative"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-white/30 rounded-full animate-pulse"></div>
                <div className="absolute right-0 top-0 w-2 h-full bg-white/50 rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-emerald-300 text-sm font-medium">
              {progress}%
            </div>
          </div>

          {/* Loading Text with Typewriter Effect */}
          <p className="text-emerald-200/70 text-sm font-medium min-h-[20px] animate-pulse">{loadingText}</p>
        </div>

        {/* Floating Elements */}
        <div className="flex justify-center space-x-4">
          {[Brain, Heart, Activity].map((Icon, index) => (
            <div
              key={index}
              className="w-12 h-12 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20 flex items-center justify-center animate-bounce"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <Icon className="h-6 w-6 text-emerald-300" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Homepage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeFeature, setActiveFeature] = useState(0)
  const [scrollY, setScrollY] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("mousemove", handleMouseMove)

    // Enhanced loading simulation
    const timer = setTimeout(() => setIsLoading(false), 3000)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
      clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 6)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const features = [
    {
      icon: Brain,
      title: "AI Destekli Öğrenme",
      description: "Kişiselleştirilmiş yapay zeka algoritmaları ile akıllı öğrenme deneyimi",
      color: "from-violet-500 to-purple-600",
      stats: "95% Doğruluk",
      gradient: "bg-gradient-to-br from-violet-50 to-purple-50",
    },
    {
      icon: Stethoscope,
      title: "Gerçek Vakalar",
      description: "Hastane ortamından alınmış 500+ gerçek klinik senaryo",
      color: "from-emerald-500 to-teal-600",
      stats: "500+ Vaka",
      gradient: "bg-gradient-to-br from-emerald-50 to-teal-50",
    },
    {
      icon: BarChart3,
      title: "Detaylı Analitik",
      description: "Performans takibi ve gelişim alanları analizi",
      color: "from-amber-500 to-orange-600",
      stats: "Real-time",
      gradient: "bg-gradient-to-br from-amber-50 to-orange-50",
    },
    {
      icon: Users,
      title: "Topluluk",
      description: "10,000+ tıp öğrencisi ve uzmanla etkileşim",
      color: "from-blue-500 to-indigo-600",
      stats: "10K+ Üye",
      gradient: "bg-gradient-to-br from-blue-50 to-indigo-50",
    },
    {
      icon: Shield,
      title: "Güvenli Platform",
      description: "HIPAA uyumlu, end-to-end şifreli güvenlik",
      color: "from-red-500 to-rose-600",
      stats: "100% Güvenli",
      gradient: "bg-gradient-to-br from-red-50 to-rose-50",
    },
    {
      icon: Globe,
      title: "Global Erişim",
      description: "7/24 her yerden erişilebilir bulut tabanlı platform",
      color: "from-cyan-500 to-blue-600",
      stats: "7/24 Erişim",
      gradient: "bg-gradient-to-br from-cyan-50 to-blue-50",
    },
  ]

  const testimonials = [
    {
      name: "Dr. Ayşe Kaya",
      role: "Tıp Fakültesi 6. Sınıf",
      university: "İstanbul Üniversitesi",
      content:
        "OpenHIS sayesinde klinik karar verme becerilerim inanılmaz gelişti. Gerçekçi vakalar ve anında geri bildirim sistemi harika!",
      rating: 5,
      avatar: "AK",
      color: "from-emerald-500 to-teal-600",
    },
    {
      name: "Prof. Dr. Mehmet Özkan",
      role: "İç Hastalıkları Uzmanı",
      university: "Hacettepe Üniversitesi",
      content: "Asistanlarımın eğitimi için vazgeçilmez bir araç. İnteraktif yapısı ve detaylı analizler çok değerli.",
      rating: 5,
      avatar: "MÖ",
      color: "from-blue-500 to-indigo-600",
    },
    {
      name: "Zeynep Demir",
      role: "Tıp Fakültesi 4. Sınıf",
      university: "Ankara Üniversitesi",
      content:
        "Sınavlara hazırlanırken en çok yararlandığım platform. Zorlu vakaları çözmek gerçekten eğlenceli ve öğretici!",
      rating: 5,
      avatar: "ZD",
      color: "from-purple-500 to-pink-600",
    },
  ]

  const stats = [
    { number: "50,000+", label: "Aktif Kullanıcı", icon: Users, color: "from-blue-500 to-indigo-600" },
    { number: "500+", label: "Klinik Vaka", icon: BookOpen, color: "from-emerald-500 to-teal-600" },
    { number: "95%", label: "Başarı Oranı", icon: Target, color: "from-amber-500 to-orange-600" },
    { number: "24/7", label: "Destek", icon: Clock, color: "from-purple-500 to-pink-600" },
  ]

  const pricingPlans = [
    {
      name: "Öğrenci",
      price: "₺99",
      period: "/ay",
      description: "Tıp öğrencileri için temel paket",
      icon: BookOpen,
      color: "from-emerald-500 to-teal-600",
      popular: false,
      features: ["100+ Klinik Vaka", "Temel AI Analizi", "Topluluk Erişimi", "Mobil Uygulama", "Email Destek"],
      gradient: "bg-gradient-to-br from-emerald-50 to-teal-50",
    },
    {
      name: "Profesyonel",
      price: "₺199",
      period: "/ay",
      description: "Uzmanlar ve asistanlar için gelişmiş paket",
      icon: Crown,
      color: "from-violet-500 to-purple-600",
      popular: true,
      features: [
        "500+ Klinik Vaka",
        "Gelişmiş AI Analizi",
        "Kişisel Mentor",
        "Öncelikli Destek",
        "Sertifika Programları",
        "Özel Raporlar",
      ],
      gradient: "bg-gradient-to-br from-violet-50 to-purple-50",
    },
    {
      name: "Kurum",
      price: "₺999",
      period: "/ay",
      description: "Hastaneler ve eğitim kurumları için",
      icon: Infinity,
      color: "from-amber-500 to-orange-600",
      popular: false,
      features: [
        "Sınırsız Vaka",
        "Özel AI Modeli",
        "Kurumsal Dashboard",
        "API Erişimi",
        "Özel Eğitim",
        "7/24 Destek",
        "Özel Entegrasyonlar",
      ],
      gradient: "bg-gradient-to-br from-amber-50 to-orange-50",
    },
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Mouse Follower Effect */}
      <div
        className="fixed w-6 h-6 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full pointer-events-none z-50 opacity-20 blur-sm transition-all duration-300 ease-out"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
        }}
      />

      {/* Glassmorphism Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-white/70 backdrop-blur-2xl border-b border-white/20 shadow-lg transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Enhanced Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition-all duration-300 scale-110"></div>
                <img src="/agrotech-logo.png" alt="AGROTECH" className="h-8 w-[72px] object-contain relative z-10" />
              </div>
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  OpenHIS
                </span>
                <div className="text-xs text-gray-500 -mt-1">AI Medical Training</div>
              </div>
            </Link>

            {/* Desktop Navigation with Glassmorphism */}
            <div className="hidden md:flex items-center space-x-8">
              {["features", "pricing", "testimonials", "about"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="relative text-gray-600 hover:text-emerald-600 transition-all duration-300 font-medium focus:outline-none group px-3 py-2 rounded-lg hover:bg-emerald-50/50 backdrop-blur-sm"
                >
                  {section === "features" && "Özellikler"}
                  {section === "pricing" && "Fiyatlar"}
                  {section === "testimonials" && "Yorumlar"}
                  {section === "about" && "Hakkında"}
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 group-hover:w-full transition-all duration-300"></div>
                </button>
              ))}
            </div>

            {/* Enhanced Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/auth/login">
                <Button
                  variant="ghost"
                  className="text-gray-600 hover:text-emerald-600 hover:bg-emerald-50/50 backdrop-blur-sm border border-transparent hover:border-emerald-200/50 transition-all duration-300"
                >
                  Giriş Yap
                </Button>
              </Link>
              <Link href="/auth/register">
                <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 border border-emerald-400/30 backdrop-blur-sm">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Ücretsiz Başla
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:bg-emerald-50/50 backdrop-blur-sm border border-transparent hover:border-emerald-200/50"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/80 backdrop-blur-2xl border-t border-white/20 shadow-2xl">
            <div className="px-4 py-6 space-y-4">
              {["features", "pricing", "testimonials", "about"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left text-gray-600 hover:text-emerald-600 transition-colors py-3 px-4 rounded-lg hover:bg-emerald-50/50 backdrop-blur-sm border border-transparent hover:border-emerald-200/50"
                >
                  {section === "features" && "Özellikler"}
                  {section === "pricing" && "Fiyatlar"}
                  {section === "testimonials" && "Yorumlar"}
                  {section === "about" && "Hakkında"}
                </button>
              ))}
              <div className="pt-4 border-t border-gray-200/50 space-y-3">
                <Link href="/auth/login">
                  <Button variant="ghost" className="w-full justify-start text-gray-600 hover:bg-emerald-50/50">
                    Giriş Yap
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Ücretsiz Başla
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Revolutionary Hero Section */}
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Advanced Background with Parallax */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-full blur-3xl animate-pulse"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          />
          <div
            className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000"
            style={{ transform: `translateY(${scrollY * -0.1}px)` }}
          />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-cyan-400/10 to-blue-400/10 rounded-full blur-3xl"></div>

          {/* Floating Elements */}
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 bg-gradient-to-r from-emerald-400/30 to-teal-400/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Enhanced Left Content */}
            <div className="space-y-10 text-center lg:text-left">
              <div className="space-y-8">
                <Badge className="bg-gradient-to-r from-emerald-100/80 to-teal-100/80 text-emerald-700 border-emerald-200/50 px-6 py-3 inline-flex items-center backdrop-blur-sm shadow-lg">
                  <Sparkles className="h-5 w-5 mr-2 animate-pulse" />
                  {"Türkiye'nin #1 Tıp Eğitim Platformu"}
                </Badge>

                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight">
                  <span className="text-gray-900">Tıp Eğitiminde</span>
                  <br />
                  <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent animate-gradient bg-300% animate-pulse">
                    Devrim
                  </span>
                </h1>

                <p className="text-xl sm:text-2xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Yapay zeka destekli interaktif simülasyonlarla gerçekçi klinik vakalar üzerinde çalışın.
                  <span className="font-semibold text-emerald-600"> Teşhis becerilerinizi güçlendirin</span> ve tıp
                  kariyerinizde öne çıkın.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                <Link href="/simulation">
                  <Button
                    size="lg"
                    className="group bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-2xl hover:shadow-3xl transition-all duration-500 px-10 py-8 text-xl w-full sm:w-auto border border-emerald-400/30 backdrop-blur-sm"
                  >
                    <Play className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform" />
                    Hemen Başla
                    <Zap className="h-5 w-5 ml-3 group-hover:rotate-12 transition-transform" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => scrollToSection("features")}
                  className="group border-2 border-emerald-200/50 text-emerald-700 hover:bg-emerald-50/50 hover:text-emerald-800 hover:border-emerald-300/50 px-10 py-8 text-xl w-full sm:w-auto backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <BookOpen className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform" />
                  Keşfet
                </Button>
              </div>

              {/* Enhanced Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-12">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center group">
                    <div
                      className={cn(
                        "w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br shadow-lg flex items-center justify-center group-hover:scale-110 transition-all duration-300",
                        stat.color,
                      )}
                    >
                      <stat.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Revolutionary Dashboard Preview */}
            <div className="relative mt-12 lg:mt-0">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/30 to-teal-400/30 rounded-[3rem] blur-3xl animate-pulse"></div>

              {/* Main Dashboard Card */}
              <Card className="relative bg-white/80 backdrop-blur-2xl border-0 shadow-3xl rounded-[3rem] overflow-hidden hover:shadow-4xl transition-all duration-500 border border-white/20">
                <CardHeader className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white p-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                  <div className="relative flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-bold">Klinik Simülasyon</CardTitle>
                      <CardDescription className="text-emerald-100 text-lg">Göğüs Ağrısı Vakası</CardDescription>
                    </div>
                    <div className="bg-white/20 rounded-2xl p-4 animate-pulse backdrop-blur-sm">
                      <Heart className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  {/* Floating Elements */}
                  <div className="absolute top-4 right-20 w-2 h-2 bg-white/40 rounded-full animate-ping"></div>
                  <div className="absolute bottom-4 left-20 w-3 h-3 bg-white/30 rounded-full animate-pulse delay-500"></div>
                </CardHeader>

                <CardContent className="p-8 space-y-8">
                  {/* Enhanced Vital Signs */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 hover:from-emerald-100 hover:to-teal-100 transition-all duration-300 border border-emerald-200/50 backdrop-blur-sm">
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-sm text-emerald-600 font-semibold">Nabız</div>
                        <Activity className="h-5 w-5 text-emerald-500 animate-pulse" />
                      </div>
                      <div className="text-3xl font-bold text-emerald-700">95 bpm</div>
                      <div className="w-full bg-emerald-200/50 rounded-full h-2 mt-3">
                        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full w-3/4 animate-pulse"></div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl p-6 hover:from-red-100 hover:to-rose-100 transition-all duration-300 border border-red-200/50 backdrop-blur-sm">
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-sm text-red-600 font-semibold">Tansiyon</div>
                        <TrendingUp className="h-5 w-5 text-red-500 animate-pulse" />
                      </div>
                      <div className="text-3xl font-bold text-red-700">150/90</div>
                      <div className="w-full bg-red-200/50 rounded-full h-2 mt-3">
                        <div className="bg-gradient-to-r from-red-500 to-rose-500 h-2 rounded-full w-4/5 animate-pulse delay-200"></div>
                      </div>
                    </div>
                  </div>

                  {/* AI Analysis Section */}
                  <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 border border-purple-200/50 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-purple-600 font-semibold flex items-center">
                        <Brain className="h-4 w-4 mr-2" />
                        AI Teşhis Analizi
                      </span>
                      <span className="font-bold text-purple-600">92%</span>
                    </div>
                    <div className="w-full bg-purple-200/50 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-2000 ease-out relative"
                        style={{ width: "92%" }}
                      >
                        <div className="absolute inset-0 bg-white/30 rounded-full animate-pulse"></div>
                        <div className="absolute right-0 top-0 w-1 h-full bg-white/60 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                    <div className="mt-3 text-xs text-purple-600/70">Miyokard infarktüsü olasılığı yüksek</div>
                  </div>

                  {/* Action Button */}
                  <Button className="w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white hover:from-emerald-600 hover:via-teal-600 hover:to-cyan-600 transition-all duration-500 py-6 text-lg font-semibold rounded-2xl shadow-xl hover:shadow-2xl border border-emerald-400/30 backdrop-blur-sm group">
                    <Award className="h-5 w-5 mr-3 group-hover:scale-110 transition-transform" />
                    Teşhisi Gönder
                    <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>

              {/* Floating Action Cards */}
              <div className="absolute -top-6 -right-6 bg-white/80 backdrop-blur-xl rounded-2xl p-4 shadow-xl border border-white/20 animate-bounce">
                <Sparkles className="h-6 w-6 text-emerald-500" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white/80 backdrop-blur-xl rounded-2xl p-4 shadow-xl border border-white/20 animate-bounce delay-500">
                <Zap className="h-6 w-6 text-purple-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button
            onClick={() => scrollToSection("features")}
            className="group text-emerald-600 hover:text-emerald-700 transition-colors focus:outline-none p-3 rounded-full bg-white/50 backdrop-blur-sm border border-emerald-200/50 shadow-lg hover:shadow-xl"
            aria-label="Scroll to features"
          >
            <ChevronDown className="h-6 w-6 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </section>

      {/* Revolutionary Features Section */}
      <section
        id="features"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50/50 to-white relative overflow-hidden"
      >
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-6 mb-20">
            <Badge className="bg-gradient-to-r from-emerald-100/80 to-teal-100/80 text-emerald-700 border-emerald-200/50 px-6 py-3 backdrop-blur-sm shadow-lg">
              ✨ Platform Özellikleri
            </Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900">
              Neden{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                OpenHIS
              </span>
              ?
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Modern teknoloji ile geleneksel tıp eğitimini birleştirerek, size en etkili öğrenme deneyimini sunuyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className={cn(
                  "group hover:shadow-2xl transition-all duration-500 border-0 bg-white/80 backdrop-blur-xl cursor-pointer relative overflow-hidden",
                  activeFeature === index && "shadow-2xl scale-105 ring-2 ring-emerald-500/20",
                  feature.gradient,
                )}
                onMouseEnter={() => setActiveFeature(index)}
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none"></div>

                <CardHeader className="pb-6 relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={cn(
                        "inline-flex w-16 h-16 rounded-3xl items-center justify-center bg-gradient-to-br shadow-xl",
                        feature.color,
                        "group-hover:scale-110 group-hover:rotate-3 transition-all duration-500",
                      )}
                    >
                      <feature.icon className="h-8 w-8 text-white" />
                    </div>
                    <Badge className={cn("bg-gradient-to-r text-white border-none shadow-lg", feature.color)}>
                      {feature.stats}
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl text-gray-900 group-hover:text-emerald-600 transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <CardDescription className="text-gray-600 leading-relaxed text-lg">
                    {feature.description}
                  </CardDescription>

                  {/* Hover Effect */}
                  <div className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <Button
                      variant="ghost"
                      className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50/50 p-0 h-auto font-semibold"
                    >
                      Daha fazla bilgi
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>

                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-emerald-400/30 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-4 left-4 w-3 h-3 bg-teal-400/20 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity delay-200"></div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Rest of the sections remain the same but with enhanced styling... */}
      {/* I'll continue with the pricing section to show the pattern */}

      {/* Revolutionary Pricing Section */}
      <section
        id="pricing"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-gray-50 to-emerald-50/30 relative overflow-hidden"
      >
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-violet-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-6 mb-20">
            <Badge className="bg-gradient-to-r from-violet-100/80 to-purple-100/80 text-violet-700 border-violet-200/50 px-6 py-3 backdrop-blur-sm shadow-lg">
              💎 Fiyatlandırma
            </Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900">
              Size Uygun{" "}
              <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                Planı Seçin
              </span>
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Her seviyeden kullanıcı için özel olarak tasarlanmış esnek fiyatlandırma seçenekleri.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={cn(
                  "relative border-0 shadow-xl hover:shadow-3xl transition-all duration-500 bg-white/80 backdrop-blur-xl overflow-hidden",
                  plan.popular && "scale-105 shadow-3xl ring-2 ring-violet-500/30 md:scale-110",
                  plan.gradient,
                )}
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent pointer-events-none"></div>

                {plan.popular && (
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-violet-500 to-purple-600 text-white px-6 py-2 shadow-xl backdrop-blur-sm border border-violet-400/30">
                      <Crown className="h-4 w-4 mr-2" />
                      En Popüler
                    </Badge>
                  </div>
                )}

                <CardHeader className="pb-6 relative z-10">
                  <div className="flex items-center space-x-4 mb-6">
                    <div
                      className={cn(
                        "inline-flex w-14 h-14 rounded-2xl items-center justify-center bg-gradient-to-br shadow-xl",
                        plan.color,
                      )}
                    >
                      <plan.icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-2xl text-gray-900">{plan.name}</CardTitle>
                      <CardDescription className="text-gray-600">{plan.description}</CardDescription>
                    </div>
                  </div>

                  <div className="flex items-baseline space-x-3">
                    <span className="text-4xl sm:text-5xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600 text-lg">{plan.period}</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-8 relative z-10">
                  <ul className="space-y-4">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={cn(
                      "w-full py-6 text-lg font-semibold transition-all duration-500 shadow-xl hover:shadow-2xl backdrop-blur-sm border",
                      plan.popular
                        ? "bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white border-violet-400/30"
                        : "bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white border-gray-700/30",
                    )}
                  >
                    {plan.name === "Kurum" ? (
                      <>
                        <MessageSquare className="h-5 w-5 mr-2" />
                        İletişime Geç
                      </>
                    ) : (
                      <>
                        <Rocket className="h-5 w-5 mr-2" />
                        Planı Seç
                      </>
                    )}
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </CardContent>

                {/* Floating Elements */}
                <div className="absolute top-6 right-6 w-3 h-3 bg-violet-400/20 rounded-full animate-pulse"></div>
                <div className="absolute bottom-6 left-6 w-2 h-2 bg-emerald-400/30 rounded-full animate-ping"></div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16 space-y-6">
            <p className="text-gray-600 text-lg">Tüm planlar 14 gün ücretsiz deneme ile gelir</p>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-gray-500">
              {[
                { icon: CheckCircle, text: "Kredi kartı gerekmez" },
                { icon: CheckCircle, text: "İstediğiniz zaman iptal" },
                { icon: CheckCircle, text: "7/24 destek" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200/50"
                >
                  <item.icon className="h-5 w-5 text-emerald-500" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Continue with other sections... */}
      {/* For brevity, I'll include the testimonials and other sections with similar enhancements */}

      {/* Enhanced Testimonials Section */}
      <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-amber-400/10 to-orange-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-6 mb-20">
            <Badge className="bg-gradient-to-r from-amber-100/80 to-orange-100/80 text-amber-700 border-amber-200/50 px-6 py-3 backdrop-blur-sm shadow-lg">
              💬 Kullanıcı Deneyimleri
            </Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900">
              Kullanıcılarımız{" "}
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Ne Diyor
              </span>
              ?
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Binlerce tıp öğrencisi ve sağlık profesyoneli OpenHIS ile becerilerini geliştiriyor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-0 shadow-xl hover:shadow-3xl transition-all duration-500 bg-white/80 backdrop-blur-xl overflow-hidden group"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent pointer-events-none"></div>

                <CardHeader className="pb-6 relative z-10">
                  <div className="flex items-center space-x-4 mb-6">
                    <div
                      className={cn(
                        "w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold shadow-xl text-xl bg-gradient-to-br",
                        testimonial.color,
                      )}
                    >
                      {testimonial.avatar}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl text-gray-900">{testimonial.name}</CardTitle>
                      <CardDescription className="text-emerald-600 font-semibold">{testimonial.role}</CardDescription>
                      <div className="text-sm text-gray-500">{testimonial.university}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-amber-400 fill-current" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <p className="text-gray-600 italic leading-relaxed text-lg">"{testimonial.content}"</p>
                </CardContent>

                {/* Floating Quote */}
                <div className="absolute top-4 right-4 text-6xl text-emerald-200/20 font-serif">"</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced About Section */}
      <section
        id="about"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50/50 to-emerald-50/30 relative overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-green-400/10 to-emerald-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-blue-400/10 to-indigo-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10 text-center lg:text-left">
              <div className="space-y-6">
                <Badge className="bg-gradient-to-r from-green-100/80 to-emerald-100/80 text-green-700 border-green-200/50 px-6 py-3 backdrop-blur-sm shadow-lg">
                  📚 Hakkımızda
                </Badge>
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900">
                  Tıp Eğitiminde
                  <br />
                  <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    Devrim
                  </span>
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  OpenHIS, tıp öğrencileri ve sağlık profesyonelleri için geliştirilmiş yenilikçi bir eğitim
                  platformudur. Gerçek hastane ortamlarından alınan vakalarla, güvenli bir simülasyon ortamında pratik
                  yapma imkanı sunuyoruz.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  "Yapay zeka destekli kişiselleştirilmiş öğrenme",
                  "Gerçek zamanlı performans analizi",
                  "Sertifikalı eğitim programları",
                  "Global tıp topluluğu erişimi",
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 justify-center lg:justify-start group">
                    <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <CheckCircle className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-gray-700 text-lg">{item}</span>
                  </div>
                ))}
              </div>

              <Button
                onClick={() => scrollToSection("pricing")}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-xl hover:shadow-2xl transition-all duration-500 px-10 py-6 text-xl backdrop-blur-sm border border-green-400/30"
              >
                <BookOpen className="h-6 w-6 mr-3" />
                Daha Fazla Bilgi
                <ArrowRight className="h-6 w-6 ml-3" />
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-green-400/30 to-emerald-400/30 rounded-[3rem] blur-3xl animate-pulse"></div>

              <Card className="relative bg-white/90 backdrop-blur-2xl border-0 shadow-3xl rounded-[3rem] overflow-hidden border border-white/20">
                <CardHeader className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white p-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                  <CardTitle className="relative flex items-center gap-3 text-2xl font-bold">
                    <BarChart3 className="h-8 w-8" />
                    Performans Dashboard
                  </CardTitle>
                  <CardDescription className="relative text-green-100 text-lg">
                    Gerçek zamanlı öğrenme analizi
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-8 space-y-8">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl hover:from-emerald-100 hover:to-teal-100 transition-all duration-300 border border-emerald-200/50">
                      <div className="text-3xl font-bold text-emerald-600 mb-2">92%</div>
                      <div className="text-sm text-emerald-700 font-semibold">Doğruluk</div>
                    </div>
                    <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl hover:from-blue-100 hover:to-indigo-100 transition-all duration-300 border border-blue-200/50">
                      <div className="text-3xl font-bold text-blue-600 mb-2">4.8</div>
                      <div className="text-sm text-blue-700 font-semibold">Ortalama</div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {[
                      { name: "Kardiyoloji", value: 95, color: "from-emerald-500 to-teal-600" },
                      { name: "Nöroloji", value: 87, color: "from-blue-500 to-indigo-600" },
                      { name: "Genel Tıp", value: 91, color: "from-purple-500 to-pink-600" },
                    ].map((subject, index) => (
                      <div key={index} className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600 font-medium">{subject.name}</span>
                          <span className="font-bold text-gray-900">{subject.value}%</span>
                        </div>
                        <div className="w-full bg-gray-200/50 rounded-full h-3 overflow-hidden">
                          <div
                            className={cn(
                              "h-3 rounded-full transition-all duration-1000 ease-out bg-gradient-to-r",
                              subject.color,
                            )}
                            style={{
                              width: `${subject.value}%`,
                              animationDelay: `${index * 0.2}s`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Revolutionary CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white/20 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

            {/* Floating Elements */}
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white/30 rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 3}s`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto text-center space-y-12 relative z-10">
          <div className="space-y-8">
            <Badge className="bg-white/20 text-white border-white/30 px-6 py-3 backdrop-blur-sm shadow-xl">
              <Rocket className="h-5 w-5 mr-2" />
              Geleceğe Hazır Olun
            </Badge>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
              Tıp Kariyerinizi <br />
              <span className="bg-gradient-to-r from-emerald-200 via-teal-200 to-cyan-200 bg-clip-text text-transparent">
                Bir Sonraki Seviyeye
              </span>{" "}
              Taşıyın
            </h2>
            <p className="text-xl sm:text-2xl text-emerald-100 max-w-3xl mx-auto leading-relaxed">
              Bugün başlayın ve binlerce tıp profesyonelinin tercih ettiği platformla becerilerinizi geliştirin.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/auth/register">
              <Button
                size="lg"
                className="group bg-white text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 shadow-2xl hover:shadow-3xl transition-all duration-500 px-12 py-8 text-xl font-bold w-full sm:w-auto backdrop-blur-sm border border-white/20"
              >
                <Rocket className="h-6 w-6 mr-3 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
                Ücretsiz Başla
                <Sparkles className="h-5 w-5 ml-3 group-hover:scale-110 transition-transform" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="group border-2 border-white/30 text-white hover:bg-white/10 hover:text-white hover:border-white/50 backdrop-blur-sm px-12 py-8 text-xl w-full sm:w-auto shadow-xl hover:shadow-2xl transition-all duration-300 bg-transparent"
            >
              <MessageSquare className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform" />
              İletişime Geç
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-emerald-100">
            {[
              { icon: CheckCircle, text: "Kredi kartı gerekmez" },
              { icon: CheckCircle, text: "Anında erişim" },
              { icon: CheckCircle, text: "Taahhüt yok" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 shadow-lg"
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6 sm:col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-3 rounded-2xl group-hover:scale-105 transition-transform shadow-xl">
                  <Stethoscope className="h-6 w-6 text-white" />
                </div>
                <div>
                  <span className="text-xl font-bold">OpenHIS</span>
                  <div className="text-xs text-gray-400">AI Medical Training</div>
                </div>
              </Link>
              <p className="text-gray-400 leading-relaxed">
                Tıp eğitiminde yenilikçi çözümler sunan, yapay zeka destekli lider platform. Geleceğin doktorlarını
                bugünden yetiştiriyoruz.
              </p>
              <div className="flex space-x-4">
                {[
                  { icon: Users, label: "50K+ Kullanıcı" },
                  { icon: Award, label: "95% Başarı" },
                  { icon: Globe, label: "7/24 Erişim" },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-2">
                      <stat.icon className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="font-bold text-white text-lg">Platform</h3>
              <div className="space-y-4">
                {[
                  { name: "Özellikler", action: () => scrollToSection("features") },
                  { name: "Fiyatlar", action: () => scrollToSection("pricing") },
                  { name: "API", href: "#" },
                  { name: "Entegrasyonlar", href: "#" },
                ].map((link, index) => (
                  <button
                    key={index}
                    onClick={link.action}
                    className="block text-gray-400 hover:text-emerald-400 transition-colors text-left focus:outline-none hover:translate-x-1 transition-transform duration-200"
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="font-bold text-white text-lg">Şirket</h3>
              <div className="space-y-4">
                {[
                  { name: "Hakkımızda", action: () => scrollToSection("about") },
                  { name: "Kariyer", href: "#" },
                  { name: "Blog", href: "#" },
                  { name: "İletişim", href: "#" },
                ].map((link, index) => (
                  <button
                    key={index}
                    onClick={link.action}
                    className="block text-gray-400 hover:text-emerald-400 transition-colors text-left focus:outline-none hover:translate-x-1 transition-transform duration-200"
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="font-bold text-white text-lg">Destek</h3>
              <div className="space-y-4">
                {["Yardım Merkezi", "Dokümantasyon", "Topluluk", "Durum"].map((link, index) => (
                  <a
                    key={index}
                    href="#"
                    className="block text-gray-400 hover:text-emerald-400 transition-colors focus:outline-none hover:translate-x-1 transition-transform duration-200"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
              <p className="text-gray-400">© 2024 OpenHIS. Tüm hakları saklıdır.</p>
              <div className="flex flex-wrap gap-6 text-sm">
                {["Gizlilik Politikası", "Kullanım Şartları", "Çerezler"].map((link, index) => (
                  <a
                    key={index}
                    href="#"
                    className="text-gray-400 hover:text-emerald-400 transition-colors focus:outline-none"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
