"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card } from "@/components/ui/card"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, AlertCircle } from "lucide-react"

const mockGradeData = [
  { bulan: "Jan", nilai: 75 },
  { bulan: "Feb", nilai: 78 },
  { bulan: "Mar", nilai: 80 },
  { bulan: "Apr", nilai: 82 },
  { bulan: "Mei", nilai: 85 },
  { bulan: "Jun", nilai: 87 },
]

const mockSubjectGrades = [
  { mapel: "Matematika", nilai: 85, status: "Baik" },
  { mapel: "Bahasa Indonesia", nilai: 80, status: "Baik" },
  { mapel: "Bahasa Inggris", nilai: 78, status: "Cukup" },
  { mapel: "IPA", nilai: 82, status: "Baik" },
  { mapel: "IPS", nilai: 76, status: "Cukup" },
]

export default function SiswaDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    const userRole = localStorage.getItem("userRole")

    if (!userData || userRole !== "siswa") {
      router.push("/login")
      return
    }

    setUser(JSON.parse(userData))
    setLoading(false)
  }, [router])

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="siswa" userName={user ? user.name : "Siswa"} />

      <main className="flex-1 ml-20 md:ml-64 overflow-auto">
        <DashboardHeader title="Dashboard Siswa" subtitle={`Selamat datang, ${user ? user.name : "Siswa"}`} />

        <div className="p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Rata-rata Nilai</p>
              <p className="text-3xl font-bold text-primary">8.5</p>
              <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +0.5 dari bulan lalu
              </p>
            </Card>

            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Kehadiran</p>
              <p className="text-3xl font-bold text-accent">95%</p>
              <p className="text-xs text-muted-foreground mt-2">2 hari sakit</p>
            </Card>

            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Status Rapor</p>
              <p className="text-3xl font-bold text-blue-600">Aktif</p>
              <p className="text-xs text-muted-foreground mt-2">Belum disetujui</p>
            </Card>

            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Poin Prestasi</p>
              <p className="text-3xl font-bold text-orange-600">45</p>
              <p className="text-xs text-muted-foreground mt-2">Dari berbagai kegiatan</p>
            </Card>
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Grade Trend */}
            <Card className="p-6 border border-border">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-foreground">Tren Nilai</h3>
                  <p className="text-xs text-muted-foreground">Pergerakan nilai setiap bulan</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={mockGradeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="bulan" stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="nilai"
                    stroke="var(--color-primary)"
                    strokeWidth={2}
                    dot={{ fill: "var(--color-primary)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            {/* Subject Grades */}
            <Card className="p-6 border border-border">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-foreground">Nilai Per Mata Pelajaran</h3>
                  <p className="text-xs text-muted-foreground">Semester Ganjil 2024/2025</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={mockSubjectGrades}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis
                    dataKey="mapel"
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    tick={{ fontSize: 12 }}
                    stroke="var(--color-muted-foreground)"
                  />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="nilai" fill="var(--color-accent)" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Subject Grades Table */}
          <Card className="p-6 border border-border">
            <h3 className="font-semibold text-foreground mb-4">Daftar Nilai Lengkap</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Mata Pelajaran</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Nilai</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Grade</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockSubjectGrades.map((grade) => (
                    <tr key={grade.mapel} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4 text-foreground">{grade.mapel}</td>
                      <td className="text-center py-3 px-4 font-semibold text-primary">{grade.nilai}</td>
                      <td className="text-center py-3 px-4">
                        <span className="px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary">
                          {grade.nilai >= 80 ? "A" : grade.nilai >= 70 ? "B" : "C"}
                        </span>
                      </td>
                      <td className="text-center py-3 px-4 text-green-600 font-medium">{grade.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Announcement */}
          <Card className="p-6 border border-accent/30 bg-accent/5">
            <div className="flex gap-4 items-start">
              <AlertCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-foreground mb-1">Pengumuman Penting</p>
                <p className="text-sm text-muted-foreground">
                  Rapor akan dikirimkan ke siswa setelah persetujuan oleh wali kelas. Pastikan data Anda sudah lengkap.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
