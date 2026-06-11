import { useState } from "react"
import { contacts } from "./data"

export default function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)

  function handleSubmit() {
    if (!name || !email || !message) return
    setSent(true)
  }

  return (
    <div className="min-h-screen px-8 md:px-16 py-16 bg-gray-50 font-sans">

      <div className="text-center mb-12">
        <p className="text-xs font-semibold text-blue-600 tracking-widest uppercase mb-3">
          Kontak
        </p>
        <h2 className="text-3xl font-bold text-gray-900">Hubungi Kami</h2>
        <div className="w-12 h-0.5 bg-blue-500 mx-auto mt-3" />
      </div>

      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12">

        <div className="flex-1">
          <p className="text-sm text-gray-500 leading-relaxed mb-8">
            Punya proyek atau pertanyaan? Jangan ragu untuk menghubungi kami.
          </p>
          <div className="flex flex-col gap-4">
            {contacts.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-gray-600 hover:text-blue-600 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 text-xs font-semibold">
                  {item.icon}
                </div>
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex-1">
          {sent ? (
            <div className="flex flex-col justify-center h-full py-8">
              <p className="text-2xl font-bold text-gray-900 mb-2">
                Terima kasih, <span className="text-blue-600">{name}</span>!
              </p>
              <p className="text-sm text-gray-500">Kami akan segera menghubungi kamu.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <input
                placeholder="Nama kamu"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-500 transition-colors bg-white placeholder-gray-400"
              />
              <input
                placeholder="Alamat email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-500 transition-colors bg-white placeholder-gray-400"
              />
              <textarea
                placeholder="Pesan kamu..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-500 transition-colors bg-white placeholder-gray-400 resize-none"
              />
              <button
                onClick={handleSubmit}
                disabled={!name || !email || !message}
                className="w-full py-3 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Kirim Pesan
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}