
import { useEffect, useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(function () {
    function onScroll() {
      const scrollY = window.scrollY;
      const offset = 140;
      const scrollPosition = scrollY + offset;

      setScrolled(scrollY > 20);

      if (scrollY < 100) {
        setActive("home");
        return;
      }

      const sections = ["home", "services", "about", "footer"];

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (!section) continue;

        if (scrollPosition >= section.offsetTop) {
          setActive(sections[i]);
          break;
        }
      }
    }

    window.addEventListener("scroll", onScroll);
    onScroll();

    return function () {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const links = [
    { label: "Home", href: "#home", id: "home" },
    { label: "Services", href: "#services", id: "services" },
    { label: "About", href: "#about", id: "about" },
    { label: "Contact", href: "#footer", id: "footer" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md backdrop-blur"
          : "bg-white/80 backdrop-blur-lg"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-20">

        {/* Logo + Company Name */}
        <a
          href="#home"
          className="flex items-center gap-3"
        >
          {/* Logo Space */}
          <div className="w-12 h-12 flex items-center justify-center rounded-full overflow-hidden">
            <img
              src="/images/abib(travelandtour).png"
              alt="Abib Travel and Tours Logo"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Company Name */}
          <h2 className="text-2xl md:text-3xl font-bold">
            Abib
            <span className="text-blue-600">Travel and Tours</span>
          </h2>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium">
          {links.map(function (item) {
            const isActive = active === item.id;

            return (
              <li key={item.id} className="relative">
                <a
                  href={item.href}
                  className={`transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isActive
                      ? "text-blue-500"
                      : "text-gray-700 hover:text-blue-400"
                  }`}
                >
                  {item.label}

                  <span
                    className={`absolute left-0 -bottom-1 h-0.5 bg-blue-400 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  ></span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          onClick={function () {
            setIsOpen(!isOpen);
          }}
          aria-label="Toggle Menu"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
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

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="bg-white px-6 py-8 space-y-6 font-medium">
          {links.map(function (item) {
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`block text-lg transition ${
                    active === item.id
                      ? "text-blue-500"
                      : "text-gray-700 hover:text-blue-400"
                  }`}
                  onClick={function () {
                    setIsOpen(false);
                  }}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

