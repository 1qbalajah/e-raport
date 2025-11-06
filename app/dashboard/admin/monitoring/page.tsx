"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { AlertCircle, CheckCircle, Clock } from "lucide-react"

const gradeDistribution = [
  { range: "90-100", count: 45 },
  { range: "80-89", count: 120 },
  { range: "70-79", count: 180 },
  { range: "60-69", count: 85 },
  { range: "< 60", count: 20 },
]

const inputProgress = [
  { bulan: "Jan", selesai: 78, proses: 22 },
  { bulan: "Feb", selesai: 85, proses: 15 },
  { bulan: "Mar", selesai: 92, proses: 8 },
]

const statusData = [
  { name: "Selesai", value: 380, fill: "var(--color-primary)" },
  { name: "Proses", value: 50, fill: "var(--color-accent)" },
  { name: "Belum", value: 20, fill: "var(--color-muted)" },
]

export default function AdminMonitoringPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    const userRole = localStorage.getItem("userRole")

    if (!userData || userRole !== "admin") {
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
      <Sidebar role="admin" userName={user?.name || "Admin"} />

      <main className="flex-1 ml-20 md:ml-64 overflow-auto">
        <DashboardHeader title="Monitoring Sistem" subtitle="Analytics dan statistik rapor digital" />

        <div className="p-6 space-y-6">
          {/* Key Metrics */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Input Nilai Selesai</p>
                  <p className="text-3xl font-bold text-primary">92%</p>
                </div>
                <CheckCircle className="w-8 h-8 text-primary/30" />
              </div>
            </Card>

            <Card className="p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Rapor Didownload</p>
                  <p className="text-3xl font-bold text-accent">245</p>
                </div>
                <CheckCircle className="w-8 h-8 text-accent/30" />
              </div>
            </Card>

            <Card className="p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Sistem Load</p>
                  <p className="text-3xl font-bold text-green-600">45%</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600/30" />
              </div>
            </Card>

            <Card className="p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Alerts</p>
                  <p className="text-3xl font-bold text-orange-600">2</p>
                </div>
                <AlertCircle className="w-8 h-8 text-orange-600/30" />
              </div>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Grade Distribution */}
            <Card className="p-6 border border-border">
              <h3 className="font-semibold text-foreground mb-4">Distribusi Nilai</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={gradeDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="range" stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="count" fill="var(--color-primary)" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Input Progress */}
            <Card className="p-6 border border-border">
              <h3 className="font-semibold text-foreground mb-4">Progress Input Nilai</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={inputProgress}>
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
                  <Line type="monotone" dataKey="selesai" stroke="var(--color-primary)" name="Selesai" />
                  <Line type="monotone" dataKey="proses" stroke="var(--color-accent)" name="Proses" />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Status Pie Chart */}
          <Card className="p-6 border border-border">
            <h3 className="font-semibold text-foreground mb-4">Status Rapor</h3>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-3">
                {statusData.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: item.fill }} />
                    <span className="text-sm text-foreground">{item.name}</span>
                    <span className="font-semibold text-primary ml-auto">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Recent Activity */}
          <Card className="p-6 border border-border">
            <h3 className="font-semibold text-foreground mb-4">Aktivitas Terbaru</h3>
            <div className="space-y-3">
              {[
                { time: "10 menit lalu", action: "Guru Siti input nilai X RPL 1" },
                { time: "30 menit lalu", action: "Siswa Andi download rapor" },
                { time: "1 jam lalu", action: "Admin backup data sistem" },
                { time: "2 jam lalu", action: "Guru Budi verifikasi nilai X RPL 2" },
              ].map((activity, idx) => (
                <div key={idx} className="flex items-start gap-3 pb-3 border-b border-border last:border-0">
                  <Clock className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
