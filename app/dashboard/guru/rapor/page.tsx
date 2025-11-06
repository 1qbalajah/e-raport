"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Download, CheckCircle, Clock } from "lucide-react"

const mockRapors = [
  { id: 1, siswa: "Andi Wijaya", nis: "001", kelas: "X RPL 1", rataRata: 82, status: "Selesai" },
  { id: 2, siswa: "Siti Nurhaliza", nis: "002", kelas: "X RPL 1", rataRata: 85, status: "Selesai" },
  { id: 3, siswa: "Budi Santoso", nis: "003", kelas: "X RPL 1", rataRata: 78, status: "Proses" },
]

export default function GuruRaporPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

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

  const filteredRapors = mockRapors.filter(
    (rapor) =>
      rapor.siswa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rapor.nis.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="guru" userName={user?.name || "Guru"} />

      <main className="flex-1 ml-20 md:ml-64 overflow-auto">
        <DashboardHeader title="Rapor Siswa" subtitle="Verifikasi dan download rapor siswa" />

        <div className="p-6 space-y-6">
          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Total Rapor</p>
              <p className="text-3xl font-bold text-primary">{mockRapors.length}</p>
            </Card>
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Selesai</p>
              <p className="text-3xl font-bold text-green-600">
                {mockRapors.filter((r) => r.status === "Selesai").length}
              </p>
            </Card>
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Proses</p>
              <p className="text-3xl font-bold text-orange-600">
                {mockRapors.filter((r) => r.status === "Proses").length}
              </p>
            </Card>
          </div>

          {/* Search */}
          <Card className="p-6 border border-border">
            <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-lg">
              <Search className="w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Cari nama atau NIS..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent border-0 outline-none w-full placeholder:text-muted-foreground"
              />
            </div>
          </Card>

          {/* Rapors Table */}
          <Card className="p-6 border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">No</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Nama</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">NIS</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Kelas</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Rata-rata</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Status</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRapors.map((rapor, idx) => (
                    <tr key={rapor.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4 text-foreground">{idx + 1}</td>
                      <td className="py-3 px-4 text-foreground font-medium">{rapor.siswa}</td>
                      <td className="text-center py-3 px-4 text-muted-foreground">{rapor.nis}</td>
                      <td className="py-3 px-4 text-foreground">{rapor.kelas}</td>
                      <td className="text-center py-3 px-4 font-semibold text-primary">{rapor.rataRata}</td>
                      <td className="text-center py-3 px-4">
                        <span className="flex items-center justify-center gap-1">
                          {rapor.status === "Selesai" ? (
                            <>
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-xs font-medium text-green-600">Selesai</span>
                            </>
                          ) : (
                            <>
                              <Clock className="w-4 h-4 text-orange-600" />
                              <span className="text-xs font-medium text-orange-600">Proses</span>
                            </>
                          )}
                        </span>
                      </td>
                      <td className="text-center py-3 px-4">
                        <Button size="sm" className="gap-2">
                          <Download className="w-3 h-3" />
                          Download
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredRapors.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <p>Tidak ada rapor yang ditemukan</p>
              </div>
            )}
          </Card>
        </div>
      </main>
    </div>
  )
}
