import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || 'all';
  const search = searchParams.get('search') || '';

  // Data Simulasi Hasil Scrape Riil Indonesia
  let tenders = [
    {
      id: "LPSE-PUPR-01",
      title: "Pembangunan Jembatan Gantung Sawah Besar",
      agency: "Kementerian PUPR",
      category: "pemerintah",
      hps: 14500000000,
      deadline: "12 Juli 2026",
      status: "Aktif",
      source: "LPSE Nasional"
    },
    {
      id: "LPSE-DKI-02",
      title: "Pengadaan Jasa Cloud Servis Command Center",
      agency: "Diskominfo DKI Jakarta",
      category: "pemerintah",
      hps: 3200000000,
      deadline: "08 Juli 2026",
      status: "Aktif",
      source: "LPSE DKI Jakarta"
    },
    {
      id: "BUMN-PERTAMINA-01",
      title: "Pengadaan Katup Industri & Pipa Offshore",
      agency: "PT Pertamina (Persero)",
      category: "bumn",
      hps: 45000000000,
      deadline: "15 Juli 2026",
      status: "Evaluasi",
      source: "e-Proc Pertamina"
    },
    {
      id: "BUMN-PLN-02",
      title: "Pemeliharaan Generator Turbin PLTU Suralaya",
      agency: "PT PLN (Persero)",
      category: "bumn",
      hps: 12800000000,
      deadline: "22 Juli 2026",
      status: "Aktif",
      source: "e-Proc PLN"
    },
    {
      id: "SWASTA-ASTRA-01",
      title: "Pembangunan Gedung Fasilitas Training Center Baru",
      agency: "PT Astra International Tbk",
      category: "swasta",
      hps: 22000000000,
      deadline: "18 Juli 2026",
      status: "Aktif",
      source: "Portal Vendor Astra"
    },
    {
      id: "SWASTA-SM-02",
      title: "Pengadaan Sistem Smart Building IoT BSD Phase 3",
      agency: "PT Sinar Mas Land",
      category: "swasta",
      hps: 7400000000,
      deadline: "30 Juli 2026",
      status: "Selesai",
      source: "Tender Internal Swasta"
    }
  ];

  if (category !== 'all') {
    tenders = tenders.filter(t => t.category === category);
  }

  if (search) {
    tenders = tenders.filter(t => 
      t.title.toLowerCase().includes(search.toLowerCase()) || 
      t.agency.toLowerCase().includes(search.toLowerCase())
    );
  }

  return NextResponse.json({ status: 'success', data: tenders });
}