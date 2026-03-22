import { useEffect } from 'react'
import { useSkillStore } from '../../stores/useSkillStore'

const Skills = () => {
  const { skills, fetchSkills } = useSkillStore()

  useEffect(() => {
    fetchSkills()
  }, [])

  return (
    <section id="skills" className="relative py-10 mt-10">
      <h2 className="text-2xl font-semibold mb-10 text-center">
        Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">

        {skills.map((s) => {
          const level = s.level ?? 3 // default

          return (
            <div
              key={s.id}
              className="group p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur hover:border-white/20 transition"
            >
              {/* 🧠 Skill Name */}
              <h3 className="text-sm font-medium mb-3">
                {s.name}
              </h3>

              {/* 📊 Level Bar */}
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-500"
                  style={{
                    width: `${(level / 5) * 100}%`,
                  }}
                />
              </div>

              {/* 🔢 Level Text */}
              <p className="text-xs text-gray-400 mt-2">
                Level {level}/5
              </p>

              {/* ✨ Hover Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition pointer-events-none bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10 rounded-xl" />
            </div>
          )
        })}

      </div>
    </section>
  )
}

export default Skills