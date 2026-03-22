import { useProfileStore } from "../../stores/useProfileStore";
import { useEffect } from "react";

const Hero = () => {
  const { profile, fetchProfile } = useProfileStore();

  const avatar =
    profile?.avatar_url ||
    `https://api.dicebear.com/7.x/initials/svg?seed=${profile?.name || "User"}`;

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!profile) return null;

  return (
    <section id="hero" className="relative py-15 mt-15">
      {/* 🌌 Glow background */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-purple-500/20 blur-[120px] rounded-full" />

      <div className="relative max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12">
        {/* 🧠 LEFT (TEXT) */}
        <div className="max-w-xl text-center md:text-center">
          <p className="text-sm text-gray-400 mb-2">Halo, Saya</p>

          <h1 className="text-4xl md:text-5xl font-bold leading-snug bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 text-transparent bg-clip-text mb-4">
            {profile.name}
          </h1>

          <div className="justify-center">
            <p className="text-gray-400 mt-3 text-lg">{profile.title}</p>

            <p className="mt-6 text-gray-300 leading-relaxed">{profile.bio}</p>
            {/* 🚀 CTA */}
            <div className="flex gap-4 mt-8 justify-center md:justify-center">
              {profile.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:opacity-90 transition">
                  GitHub
                </a>
              )}

              {profile.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  className="px-5 py-2 rounded-lg border border-white/10 hover:border-white/30 transition">
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>

        {/* 🧑 RIGHT (AVATAR) */}
        <div className="flex justify-center">
          <img
            src={avatar}
            alt="avatar"
            onError={(e) => {
              e.currentTarget.src =
                "https://api.dicebear.com/7.x/initials/svg?seed=Fallback";
            }}
            className="w-40 h-40 md:w-52 md:h-52 rounded-full object-cover border border-white/10 shadow-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
