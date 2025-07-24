import { useLocation } from "wouter";
import { Sun, MapPin } from "lucide-react";
import OptimizedImage from "./OptimizedImage";

import {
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
    <>
      {/* Green Hills Section */}
      <section className="relative h-80 md:h-96 lg:h-[28rem] overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src="/images/ranch/green-hills.webp"
            alt="Green hills surrounding Riverwood Ranch"
            className="w-full h-full object-cover"
            loading="lazy"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--ranch-green-800)]/30 to-[var(--ranch-green-800)]"></div>
      </section>
      
      <footer className="bg-[var(--ranch-green-800)] text-white py-12">
      <div className="container-ranch">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start mb-4">
              <Sun className="text-[var(--ranch-gold-500)] mr-3" size={24} />
              <h2 className="text-xl font-bold">Riverwood Ranch</h2>
            </div>
            <p className="text-[var(--ranch-cream-300-accessible)] text-sm leading-relaxed mb-4">
              A private community corporation established in 1947 to maintain private roads serving 37 
              properties in Sunland, California.
            </p>
            <div className="flex items-start justify-center md:justify-start text-sm text-[var(--ranch-cream-300-accessible)]">
              <MapPin className="text-[var(--ranch-gold-500)] mr-2 mt-0.5 flex-shrink-0" size={16} />
              <span>Adjacent to Angeles National Forest<br />Sunland, CA</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4 text-[var(--ranch-gold-500)]">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#home"
                  className="text-[var(--ranch-cream-300-accessible)] hover:text-[var(--ranch-gold-400)] transition-colors duration-300 cursor-pointer flex items-center justify-center md:justify-start group"
                  onClick={(e) => handleNavigation(e, "home")}
                >
                  <span className="w-1 h-1 bg-[var(--ranch-gold-500)] rounded-full mr-3 transition-all duration-300 group-hover:w-2 group-hover:h-2"></span>
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-[var(--ranch-cream-300-accessible)] hover:text-[var(--ranch-gold-400)] transition-colors duration-300 cursor-pointer flex items-center justify-center md:justify-start group"
                  onClick={(e) => handleNavigation(e, "about")}
                >
                  <span className="w-1 h-1 bg-[var(--ranch-gold-500)] rounded-full mr-3 transition-all duration-300 group-hover:w-2 group-hover:h-2"></span>
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#ranch-info"
                  className="text-[var(--ranch-cream-300-accessible)] hover:text-[var(--ranch-gold-400)] transition-colors duration-300 cursor-pointer flex items-center justify-center md:justify-start group"
                  onClick={(e) => handleNavigation(e, "ranch-info")}
                >
                  <span className="w-1 h-1 bg-[var(--ranch-gold-500)] rounded-full mr-3 transition-all duration-300 group-hover:w-2 group-hover:h-2"></span>
                  Ranch Information
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-[var(--ranch-cream-300-accessible)] hover:text-[var(--ranch-gold-400)] transition-colors duration-300 cursor-pointer flex items-center justify-center md:justify-start group"
                  onClick={(e) => handleNavigation(e, "faq")}
                >
                  <span className="w-1 h-1 bg-[var(--ranch-gold-500)] rounded-full mr-3 transition-all duration-300 group-hover:w-2 group-hover:h-2"></span>
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#document"
                  className="text-[var(--ranch-cream-300-accessible)] hover:text-[var(--ranch-gold-400)] transition-colors duration-300 cursor-pointer flex items-center justify-center md:justify-start group"
                  onClick={(e) => handleNavigation(e, "document")}
                >
                  <span className="w-1 h-1 bg-[var(--ranch-gold-500)] rounded-full mr-3 transition-all duration-300 group-hover:w-2 group-hover:h-2"></span>
                  Documents
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--ranch-green-600)] mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <p className="text-sm text-[var(--ranch-cream-400-accessible)] mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} Riverwood Ranch Mutual Water Company. All rights reserved.
            </p>
            <p className="text-xs text-[var(--ranch-cream-400-accessible)]">
              Established 1947 • Private Road Corporation
            </p>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
