"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Save, X } from "lucide-react"

const mockGrades = [
  { id: 1, siswa: "Andi Wijaya", nis: "001", matematika: 82, bindo: 80, inggris: 78, ipa: 85, ips: 81 },
  { id: 2, siswa: "Siti Nurhaliza", nis: "002", matematika: 85, bindo: 88, inggris: 82, ipa: 86, ips: 84 },
  { id: 3, siswa: "Budi Santoso", nis: "003", matematika: 78, bindo: 75, inggris: 76, ipa: 80, ips: 77 },
]

const mapelList = [
  { key: "matematika", label: "Matematika" },
  { key: "bindo", label: "Bahasa Indonesia" },
  { key: "inggris", label: "Bahasa Inggris" },
  { key: "ipa", label: "IPA" },
  { key: "ips", label: "IPS" },
]

export default function GuruNilaiPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [kelas, setKelas] = useState("X RPL 1")
  const [grades, setGrades] = useState(mockGrades)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editValues, setEditValues] = useState<any>({})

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

  const handleEdit = (siswa: any) => {
    setEditingId(siswa.id)
    setEditValues(siswa)
  }

  const handleSave = () => {
    setGrades(grades.map((g) => (g.id === editingId ? editValues : g)))
    setEditingId(null)
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditValues({})
  }

  const handleValueChange = (field: string, value: string) => {
    const numValue = Math.min(100, Math.max(0, Number.parseInt(value) || 0))
    setEditValues({ ...editValues, [field]: numValue })
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="guru" userName={user?.name || "Guru"} />

      <main className="flex-1 ml-20 md:ml-64 overflow-auto">
        <DashboardHeader title="Input Nilai" subtitle="Masukkan dan kelola nilai siswa" />

        <div className="p-6 space-y-6">
          {/* Kelas Selection */}
          <Card className="p-6 border border-border">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
              <div>
                <label className="text-sm font-semibold text-foreground">Pilih Kelas</label>
                <select
                  value={kelas}
                  onChange={(e) => setKelas(e.target.value)}
                  className="mt-2 px-3 py-2 rounded-lg border border-border bg-background text-foreground"
                >
                  <option>X RPL 1</option>
                  <option>X RPL 2</option>
                  <option>X TKJ</option>
                </select>
              </div>
              <Button className="gap-2 mt-8">
                <Save className="w-4 h-4" />
                Simpan Semua
              </Button>
            </div>
          </Card>

          {/* Subject Legend */}
          <Card className="p-4 border border-border">
            <p className="text-sm font-semibold text-foreground mb-3">Mata Pelajaran:</p>
            <div className="grid md:grid-cols-5 gap-4 text-sm">
              {mapelList.map((mapel) => (
                <div key={mapel.key}>
                  <span className="text-muted-foreground">{mapel.label}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Grades Table */}
          <Card className="p-6 border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">No</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Nama</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">NIS</th>
                    {mapelList.map((mapel) => (
                      <th key={mapel.key} className="text-center py-3 px-2 font-semibold text-foreground text-xs">
                        {mapel.label.split(" ")[0]}
                      </th>
                    ))}
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Rata-rata</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map((siswa, idx) => {
                    const isEditing = editingId === siswa.id
                    const displayValues = isEditing ? editValues : siswa
                    const nilaiArray = mapelList.map(
                      (m) => displayValues[m.key as keyof typeof displayValues] as number,
                    )
                    const rataRata = (nilaiArray.reduce((a, b) => a + b, 0) / nilaiArray.length).toFixed(1)

                    return (
                      <tr
                        key={siswa.id}
                        className={`border-b border-border transition-colors ${
                          isEditing ? "bg-primary/5" : "hover:bg-muted/50"
                        }`}
                      >
                        <td className="py-3 px-4 text-foreground">{idx + 1}</td>
                        <td className="py-3 px-4 text-foreground font-medium">{displayValues.siswa}</td>
                        <td className="text-center py-3 px-4 text-muted-foreground">{displayValues.nis}</td>
                        {mapelList.map((mapel) => (
                          <td key={mapel.key} className="text-center py-3 px-2">
                            {isEditing ? (
                              <Input
                                type="number"
                                min="0"
                                max="100"
                                value={displayValues[mapel.key as keyof typeof displayValues]}
                                onChange={(e) => handleValueChange(mapel.key, e.target.value)}
                                className="w-14 text-center h-8 text-sm"
                              />
                            ) : (
                              <span className="font-semibold text-primary">
                                {displayValues[mapel.key as keyof typeof displayValues]}
                              </span>
                            )}
                          </td>
                        ))}
                        <td className="text-center py-3 px-4 font-semibold text-green-600">{rataRata}</td>
                        <td className="text-center py-3 px-4">
                          {isEditing ? (
                            <div className="flex justify-center gap-2">
                              <Button size="sm" onClick={handleSave} className="gap-1">
                                <Save className="w-3 h-3" />
                                Simpan
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={handleCancel}
                                className="gap-1 bg-transparent"
                              >
                                <X className="w-3 h-3" />
                                Batal
                              </Button>
                            </div>
                          ) : (
                            <Button size="sm" variant="outline" onClick={() => handleEdit(siswa)} className="text-xs">
                              Edit
                            </Button>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Info Box */}
          <Card className="p-4 border border-accent/30 bg-accent/5">
            <p className="text-sm text-muted-foreground">
              Nilai harus berada dalam rentang 0-100. Klik tombol "Edit" untuk mengubah nilai siswa, kemudian klik
              "Simpan" untuk menyimpan perubahan.
            </p>
          </Card>
        </div>
      </main>
    </div>
  )
}
