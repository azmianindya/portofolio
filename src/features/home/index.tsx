import { valueProps, services } from "./data"

export default function Home() {
  return (
    <div className="min-h-screen font-sans">

      {/* Hero */}
      <div className="bg-blue-50 px-8 md:px-16 py-16 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 max-w-xl">
          <p className="text-xs font-semibold text-blue-600 tracking-widest uppercase mb-3">
            Studio Digital / Lumora Studio
          </p>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4 text-gray-900">
            Ubah ide hebat anda menjadi website berkelas & responsif.
          </h1>
          <p className="text-sm text-gray-500 leading-relaxed mb-8">
            Jasa pembuatan website profesional, cepat, dan dioptimalkan untuk
            performa tinggi. Cocok untuk UMKM, bisnis retail, hingga portofolio
            personal.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#portfolio" className="px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors">
              Lihat Proyek Saya
            </a>
            <a href="#kontak" className="px-5 py-2.5 border border-blue-600 text-blue-600 text-sm font-medium rounded-md hover:bg-blue-50 transition-colors">
              Konsultasi Gratis
            </a>
          </div>
        </div>
        <div className="shrink-0 w-56 h-40 bg-blue-200 rounded-xl" />
      </div>

      {/* Value Proposition */}
      <div className="px-8 md:px-16 py-12">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Value Proposition</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {valueProps.map((item) => (
            <div key={item.title} className="border border-gray-200 rounded-xl p-5 bg-white hover:shadow-sm transition-shadow">
              <p className="text-sm font-semibold text-gray-800 mb-1">{item.title}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Layanan */}
      <div className="px-8 md:px-16 py-12 bg-gray-50">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Layanan</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((item) => (
            <div key={item.title} className="border border-gray-200 rounded-xl p-5 bg-white hover:shadow-sm transition-shadow">
              <p className="text-sm font-semibold text-gray-800 mb-1">{item.title}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}