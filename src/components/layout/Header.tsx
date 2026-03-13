import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Accueil", path: "/" },
  { name: "Chambres", path: "/rooms" },
  { name: "Services", path: "/services" },
  { name: "Restaurant", path: "/restaurant" },
  { name: "À Propos", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isHomePage && !isScrolled
          ? "bg-transparent"
          : "bg-[#0a1628]/95 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <nav className="container-hotel">
        <div className="flex items-center justify-between h-20 px-4 md:px-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-10 h-10">
              <defs>
                <linearGradient id="palmGradientHeader" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{stopColor:"#4CAF50", stopOpacity:1}} />
                  <stop offset="100%" style={{stopColor:"#2E7D32", stopOpacity:1}} />
                </linearGradient>
              </defs>
              
              {/* Trunk */}
              <path d="M 48 85 Q 48 65, 49 50 Q 50 35, 49 25" 
                    fill="none" 
                    stroke="#8B6F47" 
                    strokeWidth="5" 
                    strokeLinecap="round"/>
              
              {/* Palm leaves */}
              <path d="M 49 25 Q 30 20, 12 15 Q 18 18, 25 20 Q 37 23, 49 25" 
                    fill="#4CAF50" 
                    stroke="#2E7D32" 
                    strokeWidth="1"/>
              
              <path d="M 49 25 Q 35 30, 18 42 Q 25 38, 32 34 Q 41 29, 49 25" 
                    fill="#66BB6A" 
                    stroke="#2E7D32" 
                    strokeWidth="1"/>
              
              <path d="M 49 25 Q 38 35, 22 55 Q 28 48, 35 42 Q 43 32, 49 25" 
                    fill="#81C784" 
                    stroke="#2E7D32" 
                    strokeWidth="1"/>
              
              <path d="M 49 25 Q 68 20, 86 15 Q 80 18, 73 20 Q 61 23, 49 25" 
                    fill="#4CAF50" 
                    stroke="#2E7D32" 
                    strokeWidth="1"/>
              
              <path d="M 49 25 Q 63 30, 80 42 Q 73 38, 66 34 Q 57 29, 49 25" 
                    fill="#66BB6A" 
                    stroke="#2E7D32" 
                    strokeWidth="1"/>
              
              <path d="M 49 25 Q 60 35, 76 55 Q 70 48, 63 42 Q 55 32, 49 25" 
                    fill="#81C784" 
                    stroke="#2E7D32" 
                    strokeWidth="1"/>
              
              <path d="M 49 25 Q 47 12, 49 8 Q 51 12, 49 25" 
                    fill="#4CAF50" 
                    stroke="#2E7D32" 
                    strokeWidth="1"/>
              
              <path d="M 49 25 Q 42 15, 35 10 Q 40 14, 45 18 Q 47 21, 49 25" 
                    fill="#66BB6A" 
                    stroke="#2E7D32" 
                    strokeWidth="1"/>
              
              <path d="M 49 25 Q 56 15, 63 10 Q 58 14, 53 18 Q 51 21, 49 25" 
                    fill="#66BB6A" 
                    stroke="#2E7D32" 
                    strokeWidth="1"/>
            </svg>
            <span className="font-serif text-xl md:text-2xl font-semibold text-white">
              Hôtel Néma Kadior
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "text-accent"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Book Now Button (Desktop) */}
          <div className="hidden md:block">
            <Link to="/contact" className="bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-2.5 rounded-lg transition-all">
              Réserver
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-white/10 bg-[#0a1628]"
            >
              <div className="px-4 py-4 space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block py-2 text-base font-medium transition-colors ${
                      location.pathname === link.path
                        ? "text-accent"
                        : "text-white/80"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block bg-accent hover:bg-accent/90 text-white font-semibold text-center py-3 rounded-lg mt-4"
                >
                  Réserver
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
