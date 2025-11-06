"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileText, ArrowLeft } from "lucide-react"

const DEMO_ACCOUNTS = {
  siswa: [
    { username: "siswa001", password: "password123", name: "Andi Wijaya", role: "siswa" },
    { username: "siswa002", password: "password123", name: "Siti Nurhaliza", role: "siswa" },
  ],
  guru: [
    { username: "guru001", password: "password123", name: "Ibu Siti", role: "guru" },
    { username: "guru002", password: "password123", name: "Pak Budi", role: "guru" },
    { username: "admin001", password: "password123", name: "Admin Sekolah", role: "admin" },
  ],
}

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const defaultRole = searchParams.get("role") || "siswa"
  const [selectedRole, setSelectedRole] = useState(defaultRole)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const roleMap: { [key: string]: keyof typeof DEMO_ACCOUNTS } = {
        siswa: "siswa",
        guru: "guru",
      }

      const accountsKey = roleMap[selectedRole]
      const roleAccounts = DEMO_ACCOUNTS[accountsKey] || []
      const account = roleAccounts.find((acc) => acc.username === username && acc.password === password)

      if (account) {
        localStorage.setItem("user", JSON.stringify(account))
        localStorage.setItem("userRole", account.role)

        switch (account.role) {
          case "siswa":
            router.push("/dashboard/siswa")
            break
          case "guru":
            router.push("/dashboard/guru")
            break
          case "admin":
            router.push("/dashboard/admin")
            break
          default:
            router.push("/dashboard")
        }
      } else {
        setError("Username atau password salah")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-animated flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-12 animate-float-up"></div>
        <div
          className="absolute bottom-10 right-1/4 w-64 h-64 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-12 animate-float-up"
          style={{ animationDelay: "1.5s" }}
        ></div>
        <div className="absolute top-1/3 left-0 w-96 h-1 bg-gradient-to-r from-transparent via-emerald-200 to-transparent rounded-full blur-lg opacity-20"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Header with Back Button */}
        <div className="flex justify-between items-center mb-8 animate-slide-in-left">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-300 to-teal-400 flex items-center justify-center glow-effect">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-700">Rapor Digital</span>
          </Link>
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-1 hover:bg-emerald-50 transition-all text-slate-700">
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Button>
          </Link>
        </div>

        <Card className="p-8 border-2 border-emerald-200 shadow-xl bg-white/95 backdrop-blur animate-slide-in-right glow-effect relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-mint-accent rounded-full blur-3xl opacity-15 -z-10"></div>
          <div className="space-y-6">
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-bold text-slate-900">Masuk</h1>
              <p className="text-slate-600 text-sm">Silakan masukkan kredensial Anda</p>
            </div>

            {/* Role Selection - Only Siswa and Guru */}
            <div className="space-y-3">
              <Label className="text-base font-semibold text-slate-900">Pilih Jenis Akun</Label>
              <div className="grid grid-cols-2 gap-2">
                {["siswa", "guru"].map((role) => (
                  <button
                    key={role}
                    onClick={() => {
                      setSelectedRole(role)
                      setError("")
                    }}
                    className={`py-2 px-3 rounded-lg font-medium text-sm transition-all ${
                      selectedRole === role
                        ? "bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-lg shadow-emerald-300/50"
                        : "bg-emerald-50 text-slate-700 hover:bg-emerald-100"
                    }`}
                  >
                    {role === "siswa" && "Siswa"}
                    {role === "guru" && "Guru/Admin"}
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-slate-900 font-medium">
                  Username
                </Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Masukkan username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="h-10 border-emerald-200 focus:border-emerald-400 focus:ring-emerald-200"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-900 font-medium">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-10 border-emerald-200 focus:border-emerald-400 focus:ring-emerald-200"
                />
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium animate-slide-in-right">
                  {error}
                </div>
              )}

              <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-slate-700 text-xs space-y-2">
                <p className="font-bold text-slate-900">Demo Credentials:</p>
                {selectedRole === "siswa" && (
                  <p className="text-slate-600">
                    Username: <span className="font-semibold">siswa001</span> | Password:{" "}
                    <span className="font-semibold">password123</span>
                  </p>
                )}
                {selectedRole === "guru" && (
                  <p className="text-slate-600">
                    Username: <span className="font-semibold">guru001</span> | Password:{" "}
                    <span className="font-semibold">password123</span>
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full h-10 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-white font-semibold shadow-lg hover:shadow-emerald-300/50 transition-all"
                disabled={loading}
              >
                {loading ? "Memproses..." : "Masuk"}
              </Button>
            </form>

            <p className="text-center text-sm text-slate-600">
              Kembali ke{" "}
              <Link href="/" className="text-emerald-600 hover:underline font-semibold">
                pilihan akun
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
