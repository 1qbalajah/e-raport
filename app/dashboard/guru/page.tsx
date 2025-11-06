"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { Plus, Users } from "lucide-react"

const mockClassData = [
  { name: "Selesai", value: 25, fill: "var(--color-primary)" },
  { name: "Proses", value: 15, fill: "var(--color-accent)" },
  { name: "Belum", value: 10, fill: "var(--color-muted)" },
]

const mockClasses = [
  { id: 1, nama: "X RPL 1", siswa: 32, status: "Input Nilai" },
  { id: 2, nama: "X RPL 2", siswa: 30, status: "Review" },
  { id: 3, nama: "X TKJ", siswa: 28, status: "Verifikasi" },
]

export default function GuruDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    const userRole = localStorage.getItem("userRole")

    if (!userData || userRole !== "guru") {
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
      <Sidebar role="guru" userName={user ? user.name : "Guru"} />

      <main className="flex-1 ml-20 md:ml-64 overflow-auto">
        <DashboardHeader title="Dashboard Guru" subtitle={`Selamat datang, ${user ? user.name : "Guru"}`} />

        <div className="p-6 space-y-6">
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Total Siswa</p>
              <p className="text-3xl font-bold text-primary">90</p>
              <p className="text-xs text-muted-foreground mt-2">3 kelas</p>
            </Card>
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Nilai Diinput</p>
              <p className="text-3xl font-bold text-accent">78%</p>
              <p className="text-xs text-muted-foreground mt-2">71 dari 90</p>
            </Card>
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Dalam Review</p>
              <p className="text-3xl font-bold text-orange-600">15</p>
              <p className="text-xs text-muted-foreground mt-2">Menunggu verifikasi</p>
            </Card>
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Selesai</p>
              <p className="text-3xl font-bold text-green-600">25</p>
              <p className="text-xs text-muted-foreground mt-2">Sudah disetujui</p>
            </Card>
          </div>

          {/* Status Chart & Classes */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Chart */}
            <Card className="p-6 border border-border">
              <h3 className="font-semibold text-foreground mb-4">Status Input Nilai</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={mockClassData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {mockClassData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 flex justify-center gap-6 text-xs">
                {mockClassData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: item.fill }} />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Classes List */}
            <Card className="p-6 border border-border flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Kelas Diampu</h3>
                <Button size="sm" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Input Nilai
                </Button>
              </div>
              <div className="space-y-3 flex-1">
                {mockClasses.map((cls) => (
                  <div
                    key={cls.id}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{cls.nama}</p>
                        <p className="text-xs text-muted-foreground">{cls.siswa} siswa</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-accent">{cls.status}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
