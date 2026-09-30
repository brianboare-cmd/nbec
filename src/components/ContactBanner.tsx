import { Link } from "react-router-dom";
import { Phone, MessageCircle } from "lucide-react";

const ContactBanner = () => {
  return (
    <section className="py-20 bg-navy-dark">
      <div className="container text-center">
        <h2 className="section-heading-light text-4xl md:text-5xl">
          Your Dream <span className="text-secondary">Partner</span>
        </h2>
        <p className="mt-4 text-primary-foreground/70 max-w-xl mx-auto">
          Building everything you need for successful engineering projects
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8">
          <a href="tel:0303970732" className="flex items-center gap-2 text-primary-foreground/80 hover:text-secondary transition-colors">
            <Phone className="w-5 h-5 text-secondary" />
            <span className="font-semibold">0303970732</span>
          </a>
          <a href="tel:0208645145" className="flex items-center gap-2 text-primary-foreground/80 hover:text-secondary transition-colors">
            <Phone className="w-5 h-5 text-secondary" />
            <span className="font-semibold">0208645145</span>
          </a>
          <a href="https://wa.me/233244435445" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary-foreground/80 hover:text-secondary transition-colors">
            <MessageCircle className="w-5 h-5 text-secondary" />
            <span className="font-semibold">0244435445</span>
          </a>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 mt-6 bg-secondary px-8 py-3 text-secondary-foreground font-semibold rounded-full hover:bg-orange-hover transition-colors"
        >
          Get In Touch
        </Link>
      </div>
    </section>
  );
};

export default ContactBanner;
