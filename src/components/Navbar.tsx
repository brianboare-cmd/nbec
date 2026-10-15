import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import nbecLogo from "@/assets/nbec-logo.jpg";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Departments", path: "/departments" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Management", path: "/management" },
  { label: "Careers", path: "/careers" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="bg-background shadow-sm">
        <div className="container flex items-center justify-between px-3 sm:px-4 py-3">
          <Link to="/" className="flex min-w-0 items-center gap-0">
            <img src={nbecLogo} alt="NBEC Logo" className="h-10 w-10 shrink-0 object-contain object-left" />
            <div className="ml-1 leading-tight">
              <span className="text-lg font-bold font-heading text-primary tracking-wide">NBEC</span>
              <p className="text-[10px] text-muted-foreground tracking-wider uppercase font-bold whitespace-nowrap">Engineering & Consultancy</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-secondary ${
                  location.pathname === item.path ? "text-secondary" : "text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <Link
            to="/contact"
            className="hidden md:inline-flex items-center gap-2 bg-secondary px-6 py-2.5 text-secondary-foreground text-sm font-semibold rounded-full hover:bg-orange-hover transition-colors"
          >
            Get In Touch
          </Link>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden bg-background border-t border-border pb-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-6 py-3 text-sm font-medium transition-colors ${
                  location.pathname === item.path ? "text-secondary" : "text-foreground hover:text-secondary"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="px-6 pt-2">
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block text-center bg-secondary px-6 py-2.5 text-secondary-foreground text-sm font-semibold rounded-full"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
