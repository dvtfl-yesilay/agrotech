"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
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
  Activity,
  BarChart3,
  Shield,
  Zap,
  Globe,
} from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

export default function Homepage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const features = [
    {
      icon: Brain,
      title: "Yapay Zeka Destekli",
      description: "Gelişmiş AI algoritmaları ile kişiselleştirilmiş öğrenme deneyimi",
      color: "from-purple-500 to-indigo-500",
    },
    {
      icon: Stethoscope,
      title: "Gerçekçi Vakalar",
      description: "Gerçek hastane ortamından alınmış, detaylı klinik senaryolar",
      color: "from-cyan-500 to-teal-500",
    },
    {
      icon: BarChart3,
      title: "Detaylı Analiz",
      description: "Performansınızı takip edin ve gelişim alanlarınızı keşfedin",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Users,
      title: "Topluluk",
      description: "Diğer tıp öğrencileri ve uzmanlarla etkileşim kurun",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Shield,
      title: "Güvenli Platform",
      description: "Verileriniz en yüksek güvenlik standartlarıyla korunur",
      color: "from-red-500 to-rose-500",
    },
    {
      icon: Globe,
      title: "Her Yerden Erişim",
      description: "Web tabanlı platform ile her cihazdan erişim imkanı",
      color: "from-blue-500 to-indigo-500",
    },
  ]

  const stats = [{ number: "95%", label: "Başarı Oranı", icon: Target }]

  const testimonials = [
    {
      name: "Dr. Ayşe Kaya",
      role: "Tıp Fakültesi 6. Sınıf",
      content:
        "Bu platform sayesinde klinik karar verme becerilerim çok gelişti. Gerçekçi vakalar ve anında geri bildirim harika!",
      rating: 5,
    },
    {
      name: "Dr. Mehmet Özkan",
      role: "İç Hastalıkları Uzmanı",
      content: "Asistanlarımın eğitimi için mükemmel bir araç. İnteraktif yapısı ve detaylı analizler çok faydalı.",
      rating: 5,
    },
    {
      name: "Zeynep Demir",
      role: "Tıp Fakültesi 4. Sınıf",
      content: "Sınavlara hazırlanırken en çok yararlandığım platform. Zorlu vakaları çözmek gerçekten eğlenceli!",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <div className="absolute inset-0 bg-cyan-400/30 rounded-lg blur-md"></div>
                  <div className="relative bg-gradient-to-br from-cyan-500 to-teal-500 p-2 rounded-lg">
                    <img src="/agrotech-logo.png" alt="AGROTECH Logo" className="h-6 w-[27px] object-contain" />
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute inset-0 bg-cyan-400/30 rounded-full blur-md"></div>
                  <div className="relative bg-gradient-to-br from-cyan-500 to-teal-500 p-2 rounded-full">
                    <Stethoscope className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <span className="text-xl font-bold text-white">OpenHIS</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-white/80 hover:text-white transition-colors">
                Özellikler
              </a>
              <a href="#about" className="text-white/80 hover:text-white transition-colors">
                Hakkında
              </a>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" className="text-white hover:bg-white/10">
                Giriş Yap
              </Button>
              <Button className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-none">
                Ücretsiz Başla
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:bg-white/10"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/10 backdrop-blur-lg border-t border-white/10">
            <div className="px-4 py-4 space-y-4">
              <a href="#features" className="block text-white/80 hover:text-white transition-colors">
                Özellikler
              </a>
              <a href="#about" className="block text-white/80 hover:text-white transition-colors">
                Hakkında
              </a>
              <Separator className="bg-white/20" />
              <div className="space-y-2">
                <Button variant="ghost" className="w-full text-white hover:bg-white/10 justify-start">
                  Giriş Yap
                </Button>
                <Button className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-none">
                  Ücretsiz Başla
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <Badge className="bg-gradient-to-r from-cyan-500/20 to-teal-500/20 text-cyan-300 border-cyan-500/30">
                🚀 Yeni Nesil Tıp Eğitimi
              </Badge>
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/30 to-teal-400/30 rounded-lg blur-2xl animate-pulse"></div>
                  <div className="relative bg-gradient-to-br from-cyan-500 to-teal-500 p-3 rounded-lg">
                    <img
                      src="/agrotech-logo.png"
                      alt="OpenHIS Logo"
                      className="h-6 w-[27px] animate-pulse object-contain"
                    />
                  </div>
                </div>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-teal-100">
                Klinik Becerilerinizi
                <br />
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  Geliştirin
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
                Yapay zeka destekli interaktif simülasyonlarla gerçekçi klinik vakalar üzerinde çalışın. Teşhis
                becerilerinizi güçlendirin ve tıp kariyerinizde öne çıkın.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-none text-lg px-8 py-6"
                >
                  <Play className="h-5 w-5 mr-2" />
                  Hemen Başla
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex justify-center pt-16">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-full mb-4">
                  <Target className="h-6 w-6 text-cyan-400" />
                </div>
                <div className="text-3xl font-bold text-white">95%</div>
                <div className="text-white/60">Başarı Oranı</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <Badge className="bg-gradient-to-r from-purple-500/20 to-indigo-500/20 text-purple-300 border-purple-500/30">
              ✨ Özellikler
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Neden{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">OpenHIS</span>?
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Modern teknoloji ile geleneksel tıp eğitimini birleştirerek, size en etkili öğrenme deneyimini sunuyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-white/5 backdrop-blur-lg border-white/10 hover:bg-white/10 transition-all duration-300 group"
              >
                <CardHeader>
                  <div
                    className={cn(
                      "inline-flex w-12 h-12 rounded-lg items-center justify-center bg-gradient-to-br",
                      feature.color,
                      "group-hover:scale-110 transition-transform duration-300",
                    )}
                  >
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-white/70">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border-green-500/30">
                  📚 Hakkımızda
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold text-white">
                  Tıp Eğitiminde
                  <br />
                  <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                    Devrim
                  </span>
                </h2>
                <p className="text-lg text-white/70 leading-relaxed">
                  OpenHIS, tıp öğrencileri ve sağlık profesyonelleri için geliştirilmiş yenilikçi bir eğitim
                  platformudur. Gerçek hastane ortamlarından alınan vakalarla, güvenli bir simülasyon ortamında pratik
                  yapma imkanı sunuyoruz.
                </p>
              </div>

              <div className="space-y-4">
                {["Yapay zeka destekli kişiselleştirilmiş öğrenme", "Gerçek zamanlı performans analizi"].map(
                  (item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                      <span className="text-white/80">{item}</span>
                    </div>
                  ),
                )}
              </div>

              <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white border-none">
                Daha Fazla Bilgi
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 rounded-3xl blur-3xl"></div>
              <Card className="relative bg-white/10 backdrop-blur-lg border-white/20 p-8">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-br from-cyan-500 to-teal-500 p-3 rounded-full">
                      <Activity className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">Gerçek Zamanlı Analiz</h3>
                      <p className="text-white/60">Performansınızı anlık olarak takip edin</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Teşhis Doğruluğu</span>
                      <span className="text-white">92%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                        style={{ width: "92%" }}
                      ></div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Hız Skoru</span>
                      <span className="text-white">87%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-teal-500 h-2 rounded-full"
                        style={{ width: "87%" }}
                      ></div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Genel Performans</span>
                      <span className="text-white">95%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2 rounded-full"
                        style={{ width: "95%" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <Badge className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border-amber-500/30">
              💬 Kullanıcı Yorumları
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Kullanıcılarımız{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                Ne Diyor
              </span>
              ?
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Binlerce tıp öğrencisi ve sağlık profesyoneli OpenHIS ile becerilerini geliştiriyor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="bg-white/5 backdrop-blur-lg border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-amber-400 fill-current" />
                    ))}
                  </div>
                  <CardDescription className="text-white/80 italic">"{testimonial.content}"</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    <CardTitle className="text-white text-sm">{testimonial.name}</CardTitle>
                    <p className="text-white/60 text-xs">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cyan-900/50 to-teal-900/50">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Tıp Kariyerinizi <br />
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Bir Sonraki Seviyeye
              </span>{" "}
              Taşıyın
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Bugün başlayın ve binlerce tıp profesyonelinin tercih ettiği platformla becerilerinizi geliştirin.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-none text-lg px-8 py-6"
              >
                <Zap className="h-5 w-5 mr-2" />
                Ücretsiz Başla
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 text-lg px-8 py-6 bg-transparent"
            >
              İletişime Geç
            </Button>
          </div>

          <p className="text-white/50 text-sm">💳 Kredi kartı gerekmez • 🚀 Anında erişim • ❌ Taahhüt yok</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-black/20 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <div className="absolute inset-0 bg-cyan-400/30 rounded-lg blur-md"></div>
                    <div className="relative bg-gradient-to-br from-cyan-500 to-teal-500 p-1.5 rounded-lg">
                      <img src="/agrotech-logo.png" alt="AGROTECH Logo" className="h-4 w-[18px] object-contain" />
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-cyan-400/30 rounded-full blur-md"></div>
                    <div className="relative bg-gradient-to-br from-cyan-500 to-teal-500 p-2 rounded-full">
                      <Stethoscope className="h-5 w-5 text-white" />
                    </div>
                  </div>
                </div>
                <span className="text-lg font-bold text-white">OpenHIS</span>
              </div>
              <p className="text-white/60 text-sm">Tıp eğitiminde yenilikçi çözümler sunan lider platform.</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-white font-semibold">Platform</h3>
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-white/60 hover:text-white transition-colors">
                  Özellikler
                </a>
                <a href="#" className="block text-white/60 hover:text-white transition-colors">
                  API
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-white font-semibold">Şirket</h3>
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-white/60 hover:text-white transition-colors">
                  Hakkımızda
                </a>
              </div>
            </div>
          </div>

          <Separator className="my-8 bg-white/10" />

          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
              <p className="text-white/60 text-sm">© 2024 OpenHIS. Tüm hakları saklıdır.</p>
              <div className="flex items-center space-x-2">
                <span className="text-white/40 text-xs">Geliştirici:</span>
                <img src="/agrotech-logo.png" alt="AGROTECH" className="h-3 w-[14px] object-contain" />
              </div>
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Gizlilik Politikası
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Kullanım Şartları
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Çerezler
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
