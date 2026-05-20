"use client";

import { useEffect, useState } from "react";

const links = [
  { name: "ABOUT", id: "about" },
  { name: "SERVICES", id: "services" },
  { name: "PROJECTS", id: "projects" },
  { name: "CAREERS", id: "careers" },
  { name: "CONTACT", id: "contact" },
];

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {

    const handleScroll = () => {

      setScrolled(window.scrollY > 50);

      const sections = links.map(link => {
        return document.getElementById(link.id);
      });

      sections.forEach((section) => {

        if (!section) return;

        const rect = section.getBoundingClientRect();

        if (rect.top <= 200 && rect.bottom >= 200) {
          setActive(section.id);
        }

      });

    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);

  const scrollToSection = (id: string) => {

    const section = document.getElementById(id);

    if (!section) return;

    section.scrollIntoView({
      behavior: "smooth",
    });

  };

  return (

    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-black/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >

      <div className="flex items-center justify-between px-6 py-4 md:px-10">

        {/* LOGO */}
        <div className="flex items-center">

          <img
            src="/logo.svg"
            alt="FWX Logo"
            className={`h-auto transition-all duration-500 ${
              scrolled
                ? "w-[160px] md:w-[200px]"
                : "w-[180px] md:w-[240px]"
            }`}
          />

        </div>

        {/* MENU */}
        <nav className="hidden gap-10 md:flex">

          {links.map((link) => (

            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`relative text-sm tracking-[0.18em] transition duration-300 ${
                active === link.id
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >

              {link.name}

              <span
                className={`absolute -bottom-2 left-0 h-px bg-white transition-all duration-500 ${
                  active === link.id
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />

            </button>

          ))}

        </nav>

        {/* LANGUAGE */}
        <div className="hidden text-sm tracking-[0.2em] text-gray-500 md:block">
          KR | EN | VI
        </div>

      </div>

    </header>

  );
}