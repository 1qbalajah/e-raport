"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Download, Upload, Eye, Edit2, Trash2 } from "lucide-react"

const mockStudents = [
  { id: 1, nama: "Andi Wijaya", nis: "001", kelas: "X RPL 1", status: "Aktif", rata_nilai: 82 },
  { id: 2, nama: "Siti Nurhaliza", nis: "002", kelas: "X RPL 1", status: "Aktif", rata_nilai: 85 },
  { id: 3, nama: "Budi Santoso", nis: "003", kelas: "X RPL 2", status: "Aktif", rata_nilai: 78 },
  { id: 4, nama: "Eka Putri", nis: "004", kelas: "X RPL 2", status: "Aktif", rata_nilai: 88 },
  { id: 5, nama: "Fajar Ramadhan", nis: "005", kelas: "X TKJ", status: "Aktif", rata_nilai: 80 },
]

export default function AdminSiswaPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterKelas, setFilterKelas] = useState("semua")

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

  const filteredStudents = mockStudents.filter((siswa) => {
    const matchesSearch =
      siswa.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      siswa.nis.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesKelas = filterKelas === "semua" || siswa.kelas === filterKelas
    return matchesSearch && matchesKelas
  })

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="admin" userName={user?.name || "Admin"} />

      <main className="flex-1 ml-20 md:ml-64 overflow-auto">
        <DashboardHeader title="Data Siswa" subtitle="Manajemen data siswa dan akademik" />

        <div className="p-6 space-y-6">
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Total Siswa</p>
              <p className="text-3xl font-bold text-primary">450</p>
            </Card>
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Siswa Aktif</p>
              <p className="text-3xl font-bold text-accent">448</p>
            </Card>
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Siswa Non Aktif</p>
              <p className="text-3xl font-bold text-orange-600">2</p>
            </Card>
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Rata-rata Nilai</p>
              <p className="text-3xl font-bold text-green-600">82.5</p>
            </Card>
          </div>

          {/* Filters & Actions */}
          <Card className="p-6 border border-border">
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 flex items-center gap-2 bg-muted px-3 py-2 rounded-lg">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Cari nama atau NIS..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent border-0 outline-none w-full placeholder:text-muted-foreground"
                  />
                </div>

                {/* Filter Kelas */}
                <select
                  value={filterKelas}
                  onChange={(e) => setFilterKelas(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-border bg-background text-foreground"
                >
                  <option value="semua">Semua Kelas</option>
                  <option value="X RPL 1">X RPL 1</option>
                  <option value="X RPL 2">X RPL 2</option>
                  <option value="X TKJ">X TKJ</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Tambah Siswa
                </Button>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Upload className="w-4 h-4" />
                  Import
                </Button>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Download className="w-4 h-4" />
                  Export
                </Button>
              </div>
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
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Status</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Rata-rata</th>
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
                      <td className="text-center py-3 px-4">
                        <span className="px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700">
                          {siswa.status}
                        </span>
                      </td>
                      <td className="text-center py-3 px-4 font-semibold text-primary">{siswa.rata_nilai}</td>
                      <td className="text-center py-3 px-4">
                        <div className="flex justify-center gap-2">
                          <button className="p-1 hover:bg-muted rounded transition-colors" title="Detail">
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button className="p-1 hover:bg-muted rounded transition-colors" title="Edit">
                            <Edit2 className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button className="p-1 hover:bg-destructive/10 rounded transition-colors" title="Hapus">
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </button>
                        </div>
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
