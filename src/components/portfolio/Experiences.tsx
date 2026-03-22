import { useEffect } from 'react'
import { useExperienceStore } from '../../stores/useExperienceStore'

const Experience = () => {
  const { experiences, fetchExperiences } = useExperienceStore()

  useEffect(() => {
    fetchExperiences()
  }, [])

  return (
    <section id="experience" className="relative py-32 mt-32">
      <h2 className="text-2xl font-semibold mb-10 text-center">
        Experience
      </h2>

      <div className="relative max-w-3xl mx-auto">

        {/* 🧭 LINE */}
        <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-white/10" />

        <div className="space-y-10">
          {experiences.map((e) => {
            const logo =
              e.company_logo_url ||
              `https://api.dicebear.com/7.x/initials/svg?seed=${e.company_name}`

            return (
              <div key={e.id} className="relative pl-12">

                {/* 🔵 DOT */}
                <div className="absolute left-[6px] top-2 w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]" />

                {/* 💎 CARD */}
                <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur p-5 hover:border-white/20 transition">

                  <div className="flex items-start gap-4">

                    {/* 🏢 LOGO */}
                    <img
                      src={logo}
                      className="w-10 h-10 rounded object-cover border border-white/10"
                    />

                    <div className="flex-1">

                      {/* TITLE */}
                      <h3 className="font-semibold text-lg">
                        {e.role}
                      </h3>

                      <p className="text-sm text-gray-400">
                        {e.company_name} • {e.location || 'Remote'}
                      </p>

                      {/* DATE */}
                      <p className="text-xs text-gray-500 mt-1">
                        {e.start_date} — {e.is_current ? 'Now' : e.end_date}
                      </p>

                      {/* DESCRIPTION */}
                      <p className="text-gray-300 text-sm mt-3 leading-relaxed">
                        {e.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Experience