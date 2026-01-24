import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logo from "@/assets/lvbg.png";

/* Navbar height */
const NAVBAR_HEIGHT = "h-14 md:h-20";

const Navigation: React.FC = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/services", label: "Services" },
    { path: "/ourwork", label: "Our Work" },
    { path: "/contact", label: "Contact" },
    { path: "/careers", label: "Careers" },
    
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className={`flex items-center justify-between ${NAVBAR_HEIGHT}`}>

            {/* LOGO – RESPONSIVE SAFE */}
            <Link to="/" className="flex items-center">
              <img
                src={logo}
                alt="Luvetha Tech Solutions"
                className="
                  h-10 md:h-14   /* ⬅ FIXED */
                  w-auto
                  object-contain
                "
              />
            </Link>

            {/* DESKTOP NAV */}
            <div className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-semibold transition-colors ${
                    location.pathname === item.path
                      ? "text-sky-500"
                      : "text-muted-foreground hover:text-sky-500"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              <Button
                asChild
                className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-2"
              >
                <Link to="/contact">Get Started</Link>
              </Button>
            </div>

            {/* MOBILE ICON */}
            <button
              className="md:hidden flex items-center"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-t border-border px-5 py-5 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block text-sm font-semibold ${
                  location.pathname === item.path
                    ? "text-sky-500"
                    : "text-muted-foreground"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <Button
              asChild
              className="w-full bg-sky-500 hover:bg-sky-600 text-white mt-4 py-2"
            >
              <Link to="/contact">Get Started</Link>
            </Button>
          </div>
        )}
      </nav>

      {/* PAGE OFFSET */}
      <div className={NAVBAR_HEIGHT} />
    </>
  );
};

export default Navigation;
