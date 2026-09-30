import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import nbecLogo from "@/assets/nbec-logo.jpg";

const Footer = () => {
  return (
    <footer className="bg-primary pt-16 pb-8">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img src={nbecLogo} alt="NBEC Logo" className="h-12 w-auto" loading="lazy" />
              <div className="leading-tight">
                <span className="text-lg font-bold font-heading text-primary-foreground tracking-wide">NBEC</span>
                <p className="text-[10px] text-primary-foreground/60 tracking-wider">Engineering & Consultancy</p>
              </div>
            </Link>
            <p className="mt-4 text-primary-foreground/60 text-sm leading-relaxed">
              Engineering & Management Consulting firm providing professional, technical and administrative support services since 2011.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold font-heading text-primary-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Home", path: "/" },
                { label: "About", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Departments", path: "/departments" },
                { label: "Portfolio", path: "/portfolio" },
                { label: "Management", path: "/management" },
                { label: "Careers", path: "/careers" },
                { label: "Contact", path: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="text-primary-foreground/60 hover:text-secondary text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold font-heading text-primary-foreground mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Engineering & Construction", path: "/services/engineering-construction" },
                { label: "Real Estate Development", path: "/services/real-estate" },
                { label: "Logistics/Transport", path: "/services/logistics-transport" },
                { label: "Consultancy Services", path: "/services/manpower-consulting" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="text-primary-foreground/60 hover:text-secondary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold font-heading text-primary-foreground mb-4">Contact Info</h4>
            <div className="space-y-3">
              <a href="tel:0243536135" className="flex items-start gap-3 text-primary-foreground/60 hover:text-secondary text-sm transition-colors">
                <Phone className="w-4 h-4 mt-0.5 text-secondary shrink-0" />
                0243536135
              </a>
              <a href="mailto:nbecompanyltd@gmail.com" className="flex items-start gap-3 text-primary-foreground/60 hover:text-secondary text-sm transition-colors">
                <Mail className="w-4 h-4 mt-0.5 text-secondary shrink-0" />
                nbecompanyltd@gmail.com
              </a>
              <a href="https://maps.app.goo.gl/qVX37CoVNHWKfboC7" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-primary-foreground/60 hover:text-secondary text-sm transition-colors">
                <MapPin className="w-4 h-4 mt-0.5 text-secondary shrink-0" />
                ACP Star Oil, Kings City, Accra, Ghana
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-6 text-center">
          <p className="text-primary-foreground/40 text-sm">
            <Link to="/admin" className="hover:text-primary-foreground/60 transition-colors cursor-pointer">
              © {new Date().getFullYear()} NBEC Company Limited. All rights reserved.
            </Link>
          </p>
          <p className="text-primary-foreground/30 text-xs mt-2">
            Developed by{" "}
            <a href="https://baizor.site" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">
              baizor
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
