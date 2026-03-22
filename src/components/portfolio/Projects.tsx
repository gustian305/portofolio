import { useEffect } from 'react'
import { useProjectStore } from '../../stores/useProjectStore'

const Projects = () => {
  const { projects, fetchProjects } = useProjectStore()

  useEffect(() => {
    fetchProjects()
  }, [])

  return (
    <section id="projects" className="relative py-10 mt-10">
      <h2 className="text-2xl font-semibold mb-10 text-center">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {projects.map((p) => {
          const image =
            p.image_url ||
            'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800'

          return (
            <div
              key={p.id}
              className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur hover:border-white/20 transition duration-300"
            >
              {/* IMAGE */}
              <div className="overflow-hidden">
                <img
                  src={image}
                  alt={p.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-5">

                <h3 className="font-semibold text-lg mb-1">
                  {p.title}
                </h3>

                <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                  {p.description}
                </p>

                {/* TECH */}
                <div className="flex gap-2 flex-wrap mb-4">
                  {p.tech_stack?.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded bg-white/10 text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* ACTION */}
                <div className="flex gap-3 text-sm">
                  {p.github_url && (
                    <a
                      href={p.github_url}
                      target="_blank"
                      className="text-blue-400 hover:underline"
                    >
                      Code
                    </a>
                  )}

                  {p.live_url && (
                    <a
                      href={p.live_url}
                      target="_blank"
                      className="text-purple-400 hover:underline"
                    >
                      Live
                    </a>
                  )}
                </div>
              </div>

              {/* ✨ HOVER GLOW */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition pointer-events-none bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10" />
            </div>
          )
        })}

      </div>
    </section>
  )
}

export default Projects