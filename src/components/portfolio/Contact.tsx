import { useState } from 'react'
import { messageService } from '../../services/messageService'

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async () => {
    try {
      setLoading(true)
      await messageService.create(form)
      setSuccess(true)
      setForm({ name: '', email: '', message: '' })
    } catch {
      alert('Failed to send message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="relative py-32 mt-32">

      <div className="max-w-4xl mx-auto mb-16 border-t border-white/10" />

      {/* 🌌 Glow */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-blue-500/20 blur-[120px] rounded-full" />

      <div className="relative max-w-3xl mx-auto text-center">

        {/* 🧠 TITLE */}
        <h2 className="text-2xl font-semibold mb-4">
          Let's Work Together 🚀
        </h2>

        <p className="text-gray-400 mb-10">
          Have a project in mind or just want to say hi? Feel free to reach out.
        </p>

        {/* 💎 FORM CARD */}
        <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur space-y-4">

          <div className="grid md:grid-cols-2 gap-4">
            <input
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              placeholder="Your Name"
              className="w-full px-4 py-2 rounded bg-white/5 border border-white/10 focus:border-white/30 outline-none"
            />

            <input
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              placeholder="Your Email"
              className="w-full px-4 py-2 rounded bg-white/5 border border-white/10 focus:border-white/30 outline-none"
            />
          </div>

          <textarea
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
            placeholder="Your Message..."
            rows={4}
            className="w-full px-4 py-2 rounded bg-white/5 border border-white/10 focus:border-white/30 outline-none"
          />

          {/* 🚀 BUTTON */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>

          {/* ✅ SUCCESS */}
          {success && (
            <p className="text-green-400 text-sm text-center">
              Message sent successfully ✨
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact