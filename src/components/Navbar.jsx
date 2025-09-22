// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import logo from "../logo10.png";

const sections = ["home", "aboutus", "infrastructure", "contactus"];

const productCategories = [
  "Paper & Paper Board",
  "BOPP Polyster Films, LDPE, Laminates & Foils",
  "Adhesives / Label Stock / Paper & Film",
];

const Navbar = ({ setSelectedCategory }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navLink = (id) =>
    `relative font-medium text-sm uppercase tracking-wider transition-colors duration-300 ${
      activeSection === id ? "text-[#3af26e]" : "text-white"
    } hover:text-[#3af26e] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#3af26e] hover:after:w-full after:transition-all after:duration-500`;

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-[#3af26e]/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-white">
        {/* Logo */}
        <a
          href="#home"
          onClick={() => {
            setSelectedCategory(null);
            setMenuOpen(false);
          }}
        >
          <img
            src={logo}
            alt="TR Enterprises"
            className="h-12 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 relative">
<a
  href="#home"
  onClick={() => {
    setSelectedCategory("home"); // yaha home set karo
    setMenuOpen(false);
  }}
  className={navLink("home")}
>
  Home
</a>
          <a href="#aboutus" className={navLink("aboutus")}>
            About Us
          </a>

          {/* Products Dropdown */}
          <div className="relative group">
            <button
              className={`${navLink("products")} flex items-center gap-1 px-2 py-1`}
              type="button"
            >
              <span>Products</span>
              <span className="text-sm transition-transform group-hover:rotate-90 text-[#3af26e]">
                &rsaquo;
              </span>
            </button>
            <div className="absolute top-full left-0 mt-3 bg-black/80 backdrop-blur-md rounded-xl border border-[#3af26e]/30 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 p-4 min-w-[260px]">
              <ul className="space-y-2">
                {productCategories.map((cat, i) => (
                  <li key={i}>
                    <button
                      className="w-full text-left text-white hover:text-[#3af26e] block text-sm"
                      onClick={() => handleCategoryClick(cat)}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a href="#infrastructure" className={navLink("infrastructure")}>
            Infrastructure
          </a>
<a href="#contact" className="hover:text-blue-600 transition">Contact</a>

        </nav>

        {/* Desktop Search + Button */}
        <div className="hidden md:flex items-center space-x-3">
          <input
            type="text"
            placeholder="Search..."
            className="bg-white/10 placeholder-white text-sm text-white px-4 py-2 rounded-md border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#3af26e]"
          />
          <button className="bg-[#3af26e] text-black px-5 py-2 rounded-md font-semibold hover:bg-[#2be66a] transition shadow-md">
            Send Query
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden focus:outline-none"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg
            className="w-7 h-7 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="md:hidden bg-black/80 px-6 pt-4 pb-6 text-white space-y-4 flex flex-col">
          <button
  className="block text-white text-base font-medium hover:text-[#3af26e] text-left px-4 py-3 rounded-md"
  onClick={() => {
    setSelectedCategory("home");  // <-- set "home" here
    setMenuOpen(false);
  }}
>
  Home
</button>

          <button
            className="block text-white text-base font-medium hover:text-[#3af26e] text-left px-4 py-3 rounded-md"
            onClick={() => {
              setSelectedCategory(null);
              setMenuOpen(false);
            }}
          >
            About Us
          </button>

          {/* Products Dropdown in mobile */}
          <details className="bg-white/10 rounded-lg">
            <summary className="px-4 py-3 font-semibold uppercase tracking-wide cursor-pointer hover:text-[#3af26e] flex justify-between items-center">
              Products <span className="text-2xl">&rsaquo;</span>
            </summary>
            <div className="mt-2 space-y-2 pl-4">
              {productCategories.map((cat, idx) => (
                <button
                  key={idx}
                  className="block text-sm text-white hover:text-[#3af26e] px-3 py-2 rounded-md text-left w-full"
                  onClick={() => {
                    handleCategoryClick(cat);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </details>

          <button
            className="block text-white text-base font-medium hover:text-[#3af26e] text-left px-4 py-3 rounded-md"
            onClick={() => {
              setSelectedCategory(null);
              setMenuOpen(false);
            }}
          >
            Infrastructure
          </button>
          <button
            className="block text-white text-base font-medium hover:text-[#3af26e] text-left px-4 py-3 rounded-md"
            onClick={() => {
              setSelectedCategory(null);
              setMenuOpen(false);
            }}
          >
            Contact Us
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
