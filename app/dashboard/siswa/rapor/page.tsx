"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Eye } from "lucide-react"
import html2pdf from "html2pdf.js"

const mockRapor = {
  siswa: "Andi Wijaya",
  nis: "001",
  kelas: "X RPL 1",
  semester: "Ganjil",
  tahun: "2024/2025",
  nilai: [
    { mapel: "Matematika", nilai: 82, grade: "A", deskripsi: "Sangat Baik" },
    { mapel: "Bahasa Indonesia", nilai: 80, grade: "A", deskripsi: "Sangat Baik" },
    { mapel: "Bahasa Inggris", nilai: 78, grade: "B", deskripsi: "Baik" },
    { mapel: "IPA", nilai: 85, grade: "A", deskripsi: "Sangat Baik" },
    { mapel: "IPS", nilai: 81, grade: "A", deskripsi: "Sangat Baik" },
    { mapel: "Pendidikan Jasmani", nilai: 88, grade: "A", deskripsi: "Sangat Baik" },
    { mapel: "Seni Budaya", nilai: 79, grade: "B", deskripsi: "Baik" },
    { mapel: "Praktik Kerja", nilai: 84, grade: "A", deskripsi: "Sangat Baik" },
  ],
  rataRata: 82.1,
  kehadiran: 95,
  status: "Aktif",
  catatan: "Siswa menunjukkan prestasi yang baik di semua mata pelajaran. Terus pertahankan semangat belajar.",
}

export default function SiswaRaporPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showPreview, setShowPreview] = useState(true)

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

  const handleDownloadPDF = () => {
    const element = document.getElementById("rapor-content")
    if (!element) return

    const opt = {
      margin: 10,
      filename: `Rapor_${mockRapor.siswa}_${mockRapor.semester}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: "portrait", unit: "mm", format: "a4" },
    }

    html2pdf().set(opt).from(element).save()
  }

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="siswa" userName={user?.name || "Siswa"} />

      <main className="flex-1 ml-20 md:ml-64 overflow-auto">
        <DashboardHeader title="Rapor" subtitle="Lihat dan download rapor Anda" />

        <div className="p-6 space-y-6">
          {/* Info Section */}
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Semester</p>
              <p className="text-2xl font-bold text-primary">
                {mockRapor.semester} {mockRapor.tahun}
              </p>
            </Card>
            <Card className="p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Status</p>
              <p className="text-2xl font-bold text-green-600">{mockRapor.status}</p>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              onClick={() => setShowPreview(!showPreview)}
              className="gap-2"
              variant={showPreview ? "default" : "outline"}
            >
              <Eye className="w-4 h-4" />
              {showPreview ? "Sembunyikan" : "Lihat"} Preview
            </Button>
            <Button onClick={handleDownloadPDF} className="gap-2">
              <Download className="w-4 h-4" />
              Download PDF
            </Button>
          </div>

          {/* Rapor Preview */}
          {showPreview && (
            <Card id="rapor-content" className="p-8 border border-border bg-white text-black">
              {/* Header */}
              <div className="text-center border-b border-black pb-4 mb-6">
                <h1 className="text-2xl font-bold">RAPOR DIGITAL</h1>
                <p className="text-sm">SMK IT - Sistem Manajemen Nilai dan Rapor Digital</p>
                <p className="text-xs mt-1">
                  Semester {mockRapor.semester} Tahun Ajaran {mockRapor.tahun}
                </p>
              </div>

              {/* Student Info */}
              <div className="mb-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Nama Siswa</p>
                    <p className="font-semibold">{mockRapor.siswa}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">NIS</p>
                    <p className="font-semibold">{mockRapor.nis}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Kelas</p>
                    <p className="font-semibold">{mockRapor.kelas}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Status</p>
                    <p className="font-semibold">{mockRapor.status}</p>
                  </div>
                </div>
              </div>

              {/* Grades Table */}
              <div className="mb-6">
                <h3 className="font-bold text-lg mb-3">NILAI MATA PELAJARAN</h3>
                <table className="w-full text-sm border-collapse border border-gray-400">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-400 px-3 py-2 text-left">No</th>
                      <th className="border border-gray-400 px-3 py-2 text-left">Mata Pelajaran</th>
                      <th className="border border-gray-400 px-3 py-2 text-center">Nilai</th>
                      <th className="border border-gray-400 px-3 py-2 text-center">Grade</th>
                      <th className="border border-gray-400 px-3 py-2 text-left">Deskripsi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockRapor.nilai.map((item, idx) => (
                      <tr key={idx} className="hover:bg-gray-50">
                        <td className="border border-gray-400 px-3 py-2">{idx + 1}</td>
                        <td className="border border-gray-400 px-3 py-2">{item.mapel}</td>
                        <td className="border border-gray-400 px-3 py-2 text-center font-semibold">{item.nilai}</td>
                        <td className="border border-gray-400 px-3 py-2 text-center">{item.grade}</td>
                        <td className="border border-gray-400 px-3 py-2">{item.deskripsi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary */}
              <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
                <div className="border border-gray-400 p-3">
                  <p className="text-gray-600">Rata-rata Nilai</p>
                  <p className="text-xl font-bold">{mockRapor.rataRata}</p>
                </div>
                <div className="border border-gray-400 p-3">
                  <p className="text-gray-600">Kehadiran</p>
                  <p className="text-xl font-bold">{mockRapor.kehadiran}%</p>
                </div>
                <div className="border border-gray-400 p-3">
                  <p className="text-gray-600">Status</p>
                  <p className="text-xl font-bold">LULUS</p>
                </div>
              </div>

              {/* Notes */}
              <div className="mb-6">
                <h4 className="font-bold mb-2">CATATAN GURU PEMBIMBING</h4>
                <p className="text-sm border border-gray-400 p-3 bg-gray-50">{mockRapor.catatan}</p>
              </div>

              {/* Footer */}
              <div className="text-xs text-gray-600 text-center border-t border-gray-400 pt-4">
                <p>Dokumen ini dicetak secara otomatis dari Sistem Rapor Digital SMK IT</p>
                <p>Tanggal Cetak: {new Date().toLocaleDateString("id-ID")}</p>
              </div>
            </Card>
          )}

          {/* Digital Display */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Grades Summary */}
            <Card className="p-6 border border-border">
              <h3 className="font-semibold text-foreground mb-4">Ringkasan Nilai</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-border">
                  <span className="text-muted-foreground">Rata-rata Nilai</span>
                  <span className="font-bold text-primary text-lg">{mockRapor.rataRata}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-border">
                  <span className="text-muted-foreground">Kehadiran</span>
                  <span className="font-bold text-accent text-lg">{mockRapor.kehadiran}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Status</span>
                  <span className="px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-700">
                    LULUS
                  </span>
                </div>
              </div>
            </Card>

            {/* Grade Distribution */}
            <Card className="p-6 border border-border">
              <h3 className="font-semibold text-foreground mb-4">Sebaran Nilai</h3>
              <div className="space-y-2">
                {mockRapor.nilai.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex-1">{item.mapel}</span>
                    <div className="w-24 bg-muted rounded h-2 overflow-hidden ml-2">
                      <div className="bg-primary h-full" style={{ width: `${(item.nilai / 100) * 100}%` }} />
                    </div>
                    <span className="font-semibold text-primary ml-2 w-10 text-right">{item.nilai}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Notes Section */}
          <Card className="p-6 border border-accent/30 bg-accent/5">
            <h3 className="font-semibold text-foreground mb-2">Catatan Guru</h3>
            <p className="text-sm text-muted-foreground">{mockRapor.catatan}</p>
          </Card>
        </div>
      </main>
    </div>
  )
}
