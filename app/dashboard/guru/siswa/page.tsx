"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, Eye } from "lucide-react"

const mockStudents = [
  { id: 1, nama: "Andi Wijaya", nis: "001", kelas: "X RPL 1", rata_nilai: 82, status_nilai: "Selesai" },
  { id: 2, nama: "Siti Nurhaliza", nis: "002", kelas: "X RPL 1", rata_nilai: 85, status_nilai: "Selesai" },
  { id: 3, nama: "Budi Santoso", nis: "003", kelas: "X RPL 1", rata_nilai: 78, status_nilai: "Proses" },
]

export default function GuruSiswaPage() {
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

  const filteredStudents = mockStudents.filter(
    (siswa) =>
      siswa.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      siswa.nis.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="guru" userName={user?.name || "Guru"} />

      <main className="flex-1 ml-20 md:ml-64 overflow-auto">
        <DashboardHeader title="Data Siswa" subtitle="Daftar siswa yang diampu" />

        <div className="p-6 space-y-6">
          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Total Siswa</p>
              <p className="text-3xl font-bold text-primary">90</p>
              <p className="text-xs text-muted-foreground mt-1">3 kelas</p>
            </Card>
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Nilai Selesai</p>
              <p className="text-3xl font-bold text-accent">78</p>
              <p className="text-xs text-muted-foreground mt-1">87%</p>
            </Card>
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Rata-rata Nilai</p>
              <p className="text-3xl font-bold text-green-600">82.3</p>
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

          {/* Students Table */}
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
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Status Nilai</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((siswa, idx) => (
                    <tr key={siswa.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4 text-foreground">{idx + 1}</td>
                      <td className="py-3 px-4 text-foreground font-medium">{siswa.nama}</td>
                      <td className="text-center py-3 px-4 text-muted-foreground">{siswa.nis}</td>
                      <td className="py-3 px-4 text-foreground">{siswa.kelas}</td>
                      <td className="text-center py-3 px-4 font-semibold text-primary">{siswa.rata_nilai}</td>
                      <td className="text-center py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            siswa.status_nilai === "Selesai"
                              ? "bg-green-100 text-green-700"
                              : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {siswa.status_nilai}
                        </span>
                      </td>
                      <td className="text-center py-3 px-4">
                        <button className="p-1 hover:bg-muted rounded transition-colors" title="Lihat Detail">
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredStudents.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <p>Tidak ada data siswa yang ditemukan</p>
              </div>
            )}
          </Card>
        </div>
      </main>
    </div>
  )
}
