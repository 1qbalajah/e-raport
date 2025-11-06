"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card } from "@/components/ui/card"
import { Activity, Users, BookOpen, AlertTriangle } from "lucide-react"

export default function AdminDashboard() {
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
        <DashboardHeader title="Dashboard Admin" subtitle="Monitoring Sistem Rapor Digital" />

        <div className="p-6 space-y-6">
          {/* System Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Siswa</p>
                  <p className="text-3xl font-bold text-primary">450</p>
                </div>
                <Users className="w-8 h-8 text-primary/30" />
              </div>
            </Card>

            <Card className="p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Guru</p>
                  <p className="text-3xl font-bold text-accent">35</p>
                </div>
                <BookOpen className="w-8 h-8 text-accent/30" />
              </div>
            </Card>

            <Card className="p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Sistem Status</p>
                  <p className="text-3xl font-bold text-green-600">Online</p>
                </div>
                <Activity className="w-8 h-8 text-green-600/30" />
              </div>
            </Card>

            <Card className="p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Alerts</p>
                  <p className="text-3xl font-bold text-orange-600">2</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-orange-600/30" />
              </div>
            </Card>
          </div>

          {/* Content Area */}
          <Card className="p-8 border border-border text-center text-muted-foreground">
            <p className="text-lg font-medium mb-2">Admin Dashboard Extended</p>
            <p className="text-sm">
              Fitur lengkap monitoring, manajemen data siswa & guru, setting tahun ajaran, dan backup sistem tersedia di
              tab navigasi.
            </p>
          </Card>
        </div>
      </main>
    </div>
  )
}
