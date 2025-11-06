"use client"

import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Users, ClipboardList } from "lucide-react"

export default function Home() {
  const router = useRouter()

  const handleRoleSelect = (role: string) => {
    router.push(`/login?role=${role}`)
  }

  return (
    <div className="min-h-screen bg-gradient-animated flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating element 1 - Soft mint */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-float-up"></div>
        {/* Floating element 2 - Soft teal */}
        <div
          className="absolute bottom-20 right-10 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-float-up"
          style={{ animationDelay: "1.5s" }}
        ></div>
        {/* Floating element 3 - Soft cyan */}
        <div
          className="absolute top-1/2 left-1/3 w-64 h-64 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-12 animate-float-up"
          style={{ animationDelay: "2.5s" }}
        ></div>
        {/* Accent line - Mint to teal */}
        <div className="absolute top-1/4 right-1/4 w-96 h-1 bg-gradient-to-r from-emerald-200 via-teal-200 to-cyan-200 rounded-full blur-lg opacity-30"></div>
        {/* Accent line 2 - Teal to emerald */}
        <div className="absolute bottom-1/3 left-1/4 w-80 h-1 bg-gradient-to-r from-teal-200 via-emerald-200 to-transparent rounded-full blur-lg opacity-25"></div>
        {/* Center glow effect */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-emerald-300/15 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-2xl relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center justify-center mb-12 text-center animate-slide-in-left">
          <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-emerald-300 to-teal-400 flex items-center justify-center mb-6 shadow-lg glow-effect-strong animate-pulse-glow">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-slate-700 mb-3">Rapor Digital SMK IT</h1>
          <p className="text-lg text-slate-600 font-medium">Sistem Manajemen Nilai & Rapor Digital Terintegrasi</p>
        </div>

        {/* Role Selection */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Siswa Card */}
          <Card
            className="p-8 border-2 border-emerald-200 bg-white hover:border-emerald-300 transition-all cursor-pointer group shadow-lg hover:shadow-emerald-200/50 animate-slide-in-right relative overflow-hidden"
            onClick={() => handleRoleSelect("siswa")}
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-mint-accent rounded-full blur-3xl opacity-10 -z-10"></div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-300 to-teal-400 flex items-center justify-center group-hover:from-emerald-400 group-hover:to-teal-500 transition-all shadow-lg glow-effect">
                <ClipboardList className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Login Siswa</h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Lihat nilai, absensi, dan rapor pribadi Anda secara real-time
                </p>
              </div>
              <Button
                onClick={() => handleRoleSelect("siswa")}
                className="w-full mt-4 gap-2 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-white font-semibold shadow-lg hover:shadow-emerald-300/50 transition-all"
              >
                Masuk Sebagai Siswa
              </Button>
            </div>
          </Card>

          {/* Guru/Admin Card */}
          <Card
            className="p-8 border-2 border-teal-200 bg-white hover:border-teal-300 transition-all cursor-pointer group shadow-lg hover:shadow-teal-200/50 animate-slide-in-right relative overflow-hidden"
            style={{ animationDelay: "0.1s" }}
            onClick={() => handleRoleSelect("guru")}
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-teal-accent rounded-full blur-3xl opacity-10 -z-10"></div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-400 flex items-center justify-center group-hover:from-teal-500 group-hover:to-cyan-500 transition-all shadow-lg glow-effect">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Login Guru/Admin</h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Kelola data nilai, siswa, dan sistem rapor digital sekolah
                </p>
              </div>
              <Button
                onClick={() => handleRoleSelect("guru")}
                className="w-full mt-4 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold shadow-lg hover:shadow-teal-300/50 transition-all"
              >
                Masuk Sebagai Guru/Admin
              </Button>
            </div>
          </Card>
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center text-slate-600 text-sm animate-float-up" style={{ animationDelay: "0.5s" }}>
          <p className="font-medium">Sistem Rapor Digital © 2025 SMK IT. Semua hak dilindungi.</p>
        </div>
      </div>
    </div>
  )
}
