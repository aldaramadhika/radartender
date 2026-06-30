'use client';
import { useState, useEffect } from 'react';

export default function Home() {
  const [tenders, setTenders] = useState([]);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTenders() {
      setLoading(true);
      try {
        const res = await fetch(`/api/tenders?category=${category}&search=${search}`);
        const result = await res.json();
        setTenders(result.data || []);
      } catch (err) {
        console.error("Gagal memuat data tender", err);
      }
      setLoading(false);
    }
    loadTenders();
  }, [category, search]);

  const formatRupiah = (num) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-blue-900 text-white shadow-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">🎯</span>
            <h1 className="text-xl font-bold tracking-wide">RadarTender.id</h1>
          </div>
          <span className="bg-blue-800 text-xs px-3 py-1 rounded-full text-blue-200 font-mono">v1.0-MVP</span>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 font-medium">Total Tender Terlacak</p>
              <h3 className="text-3xl font-bold text-slate-800 mt-1">1,248</h3>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg text-xl">📋</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 font-medium">Nilai HPS Aktif</p>
              <h3 className="text-3xl font-bold text-emerald-600 mt-1">Rp 4.2 T</h3>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg text-xl">💰</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 font-medium">Situs Sumber Scrape</p>
              <h3 className="text-3xl font-bold text-amber-600 mt-1">42 Portal</h3>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-lg text-xl">🌐</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex p-1 bg-slate-100 rounded-lg w-full md:w-auto">
            <button onClick={() => setCategory('all')} className={`flex-1 md:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all ${category === 'all' ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>Semua</button>
            <button onClick={() => setCategory('pemerintah')} className={`flex-1 md:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all ${category === 'pemerintah' ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>Pemerintah</button>
            <button onClick={() => setCategory('bumn')} className={`flex-1 md:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all ${category === 'bumn' ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>BUMN</button>
            <button onClick={() => setCategory('swasta')} className={`flex-1 md:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all ${category === 'swasta' ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>Swasta</button>
          </div>

          <div className="relative w-full md:w-80">
            <input 
              type="text" 
              placeholder="Cari tender atau instansi..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white transition-all"
            />
            <span className="absolute left-3 top-2.5 text-slate-400 text-sm">🔍</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider border-b border-slate-100">
                  <th className="p-4 font-semibold">Nama Paket Pengadaan</th>
                  <th className="p-4 font-semibold">Instansi / Korporasi</th>
                  <th className="p-4 font-semibold">Nilai HPS</th>
                  <th className="p-4 font-semibold">Batas Waktu</th>
                  <th className="p-4 font-semibold">Sumber</th>
                  <th className="p-4 font-semibold text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="text-center p-8 text-slate-400">Memuat data terbaru... ⏳</td>
                  </tr>
                ) : tenders.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center p-8 text-slate-400">Tidak ada data tender yang cocok.</td>
                  </tr>
                ) : (
                  tenders.map((tender) => (
                    <tr key={tender.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-4">
                        <div className="font-semibold text-blue-900 max-w-md">{tender.title}</div>
                        <div className="text-xs text-slate-400 font-mono mt-1">{tender.id}</div>
                      </td>
                      <td className="p-4 font-medium text-slate-800">{tender.agency}</td>
                      <td className="p-4 font-mono font-semibold text-slate-900">{formatRupiah(tender.hps)}</td>
                      <td className="p-4">
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-red-50 text-red-700">
                          ⏱️ {tender.deadline}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="text-xs font-medium bg-slate-100 px-2.5 py-1 rounded-full text-slate-600 border border-slate-200">
                          {tender.source}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-all">
                          Lihat Detail
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}