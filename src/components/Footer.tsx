import { Link, useLocation } from "wouter";
import { Sun, MapPin, Mail } from "lucide-react";

import {
  scrollToElement,
  scrollToElementWithNavbarOffset,
} from "@/lib/utils";

export default function Footer() {
  const [location, setLocation] = useLocation();
  const isHomePage = location === "/";

  const handleNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    e.preventDefault();
    if (isHomePage) {
      scrollToElementWithNavbarOffset(sectionId);
    } else {
      setLocation("/");
      // Wait for navigation to complete before scrolling
      setTimeout(() => {
        scrollToElementWithNavbarOffset(sectionId);
      }, 100);
    }
  };
  return (
    <footer className="bg-[var(--ranch-green-800)] text-white py-12">
      <div className="container-ranch">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <Sun className="text-[var(--ranch-gold-500)] mr-3" size={24} />
              <h2 className="text-xl font-bold">Riverwood Ranch</h2>
            </div>
            <p className="text-[var(--ranch-cream-300)] text-sm leading-relaxed">
              A private community corporation managing road easements for 36
              properties in Southern California.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[var(--ranch-gold-500)]">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#home"
                  className="text-[var(--ranch-cream-300)] hover:text-[var(--ranch-gold-400)] transition-colors duration-300 cursor-pointer flex items-center group"
                  onClick={(e) => handleNavigation(e, "home")}
                >
                  <span className="w-1 h-1 bg-[var(--ranch-gold-500)] rounded-full mr-3 transition-all duration-300 group-hover:w-2 group-hover:h-2"></span>
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-[var(--ranch-cream-300)] hover:text-[var(--ranch-gold-400)] transition-colors duration-300 cursor-pointer flex items-center group"
                  onClick={(e) => handleNavigation(e, "about")}
                >
                  <span className="w-1 h-1 bg-[var(--ranch-gold-500)] rounded-full mr-3 transition-all duration-300 group-hover:w-2 group-hover:h-2"></span>
                  About Us
                </a>
              </li>
             
             
            </ul>
          </div>

          <div>
            
          </div>
        </div>

        <div className="border-t border-[var(--ranch-green-600)] mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-[var(--ranch-cream-400)]">
            &copy; {new Date().getFullYear()} Riverwood Ranch Corporation. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            
          </div>
        </div>
      </div>
    </footer>
  );
}
