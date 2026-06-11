import { skills, experiences } from "./data"

export default function About() {
  return (
    <div className="min-h-screen px-8 md:px-16 py-16 font-sans">

      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-xs font-semibold text-blue-600 tracking-widest uppercase mb-3">
          Tentang
        </p>
        <h2 className="text-3xl font-bold text-gray-900">Lumora Studio</h2>
        <div className="w-12 h-0.5 bg-blue-500 mx-auto mt-3" />
      </div>

      {/* Bio */}
      <div className="max-w-2xl mx-auto text-center mb-16">
        <p className="text-sm text-gray-500 leading-relaxed">
          Kami adalah studio digital yang berfokus pada pembuatan website
          profesional, cepat, dan responsif. Dengan pengalaman di berbagai
          proyek, kami siap membantu bisnis kamu hadir secara digital dengan
          tampilan yang berkelas.
        </p>
      </div>

      {/* Skills */}
      <div className="max-w-3xl mx-auto mb-16">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Tech Stack</h3>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <div key={skill} className="px-4 py-2 border border-blue-200 bg-blue-50 rounded-lg text-sm text-blue-600 font-medium">
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="max-w-3xl mx-auto">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Pengalaman</h3>
        <div className="flex flex-col gap-4">
          {experiences.map((item) => (
            <div key={item.title} className="border border-gray-200 rounded-xl p-5 bg-white hover:shadow-sm transition-shadow">
              <div className="flex justify-between items-start mb-1">
                <p className="text-sm font-semibold text-gray-800">{item.title}</p>
                <span className="text-xs text-gray-400">{item.year}</span>
              </div>
              <p className="text-xs text-blue-600 mb-2">{item.role}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}