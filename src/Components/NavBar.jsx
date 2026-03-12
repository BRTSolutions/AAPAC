import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const NavBar = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "ACCUEIL", path: "/#accueil" },
    { name: "À PROPOS", path: "/#propos" },
    { name: "PROGRAMME", path: "/#programme" },
    { name: "ACTUALITÉS", path: "/Actualités" },
    { name: "GALERIE", path: "/#galerie" },
    { name: "CONTACT", path: "/#contact" },
  ];

  const handleScroll = (path) => {
    if (isHomePage && path.includes("#")) {
      const id = path.split("#")[1];
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#1a1a1a]/95 backdrop-blur-sm border-b border-white/5">
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-12 py-4">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tighter text-[#E8D8C3]"
        >
          FILAP<span className="text-[#8B1E2D]">.</span>
        </Link>

        <ul className="hidden md:flex gap-10">
          {navLinks.map((nav, index) => (
            <li key={index}>
              <Link
                to={nav.path}
                onClick={() => handleScroll(nav.path)}
                className="text-sm font-medium tracking-widest text-[#E8D8C3]/80 hover:text-[#C6A75E] transition-all duration-300 hover:scale-110"
              >
                {nav.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <button className="hidden md:block bg-[#8B1E2D] hover:bg-[#6b1722] text-white text-xs font-bold tracking-widest rounded-full px-6 py-2.5 transition-all duration-300 hover:scale-105 shadow-lg">
            <a href="#contact">PARTICIPER</a>
          </button>

          <button
            className="md:hidden relative w-6 h-6"
            onClick={() => setOpen(!open)}
          >
            <span
              className={`absolute h-[2px] w-full bg-[#E8D8C3] transition-all duration-300 ${
                open ? "rotate-45 top-3" : "top-1"
              }`}
            ></span>

            <span
              className={`absolute h-[2px] w-full bg-[#E8D8C3] transition-all duration-300 ${
                open ? "opacity-0" : "top-3"
              }`}
            ></span>

            <span
              className={`absolute h-[2px] w-full bg-[#E8D8C3] transition-all duration-300 ${
                open ? "-rotate-45 top-3" : "top-5"
              }`}
            ></span>
          </button>
        </div>
      </nav>
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-6 py-6 bg-[#1a1a1a]">
          {navLinks.map((nav, index) => (
            <li
              key={index}
              className={`transform transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0"
              }`}
            >
              <Link
                to={nav.path}
                onClick={() => handleScroll(nav.path)}
                className="text-[#E8D8C3] text-sm tracking-widest hover:text-[#C6A75E] transition"
              >
                {nav.name}
              </Link>
            </li>
          ))}

          <button className="bg-[#8B1E2D] text-white text-xs font-bold tracking-widest rounded-full px-6 py-2.5 hover:scale-105 transition">
            <a href="#contact">PARTICIPER</a>
          </button>
        </ul>
      </div>
    </header>
  );
};

export default NavBar;
