import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLocation } from "wouter";

// Links for scrolling within the homepage
const scrollLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Ranch Info", href: "#ranch-info" },
  { name: "Documents", href: "#document" },
];



export default function SimpleNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();
  const [isHomePage, setIsHomePage] = useState(true);

  useEffect(() => {
    setIsHomePage(location === "/");
  }, [location]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToElement = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, elementId: string) => {
    e.preventDefault();
    if (isHomePage) {
      scrollToElement(elementId);
    } else {
      window.location.href = `/#${elementId}`;
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-[var(--ranch-green-800)] backdrop-blur-sm bg-opacity-95 text-white shadow-lg z-50">
      <div className="container-ranch px-4 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => {
              if (isHomePage) {
                window.scrollTo({ top: 0, behavior: "smooth" });
              } else {
                window.location.href = "/";
              }
            }}
            className="flex items-center gap-3 text-2xl font-bold text-[var(--ranch-green-700)] hover:text-[var(--ranch-green-600)] transition-colors duration-300 py-3 bg-transparent border-none cursor-pointer"
          >
            <img 
              src="/images/ranch/tractor_yellow.png" 
              alt="Riverwood Ranch Logo" 
              className="w-10 h-10 object-contain"
            />
            Riverwood Ranch
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {isHomePage && scrollLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white hover:text-[var(--ranch-gold-400)] transition-all duration-300 cursor-pointer font-medium relative group py-3 px-3"
                onClick={(e) => handleNavigation(e, link.href.substring(1))}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--ranch-gold-400)] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-3 rounded-lg hover:bg-[var(--ranch-green-600)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--ranch-gold-400)] focus:ring-offset-2 focus:ring-offset-[var(--ranch-green-500)]"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-[var(--ranch-green-400)] pt-4 animate-slide-up">
            <div className="flex flex-col space-y-4">
              {isHomePage && scrollLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-white hover:text-[var(--ranch-gold-400)] transition-colors duration-300 cursor-pointer font-medium py-3 px-4 rounded-lg hover:bg-[var(--ranch-green-600)]"
                  onClick={(e) => handleNavigation(e, link.href.substring(1))}
                >
                  {link.name}
                </a>
              ))}
              
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}