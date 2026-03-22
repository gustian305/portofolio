import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", id: "hero" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("hero");

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // 🔥 Detect active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      navItems.forEach((item) => {
        const el = document.getElementById(item.id);
        if (!el) return;

        const offsetTop = el.offsetTop - 100;
        const height = el.offsetHeight;

        if (scrollY >= offsetTop && scrollY < offsetTop + height) {
          setActive(item.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="sticky top-0 z-50 backdrop-blur-xl bg-gradient-to-r from-[#0a0f2c]/70 via-[#050816]/60 to-[#0a0f2c]/70 border-b border-white/5">
      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-center">
        <div className="flex gap-8 text-sm font-medium relative text-white">
          {navItems.map((item) => {
            const isActive = active === item.id;

            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative transition duration-300 ${
                  isActive ? "text-white" : "text-white-400 hover:text-white"
                }`}>
                {item.label}

                {/* Glow underline */}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 ${
                    isActive
                      ? "w-full shadow-[0_0_10px_rgba(99,102,241,0.8)]"
                      : "w-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
