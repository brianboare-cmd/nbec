import { Phone, Mail } from "lucide-react";

const ExperienceBar = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          <div className="text-center">
            <span className="text-6xl font-bold font-heading text-secondary">25+</span>
            <p className="text-muted-foreground mt-1">Years of Experience</p>
          </div>

          <div className="hidden md:block w-px h-16 bg-border" />

          <div className="flex flex-col sm:flex-row gap-8">
            <a href="tel:0243536135" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase">Make a call</p>
                <p className="font-semibold text-primary">0243536135</p>
              </div>
            </a>

            <a href="mailto:nbecompanyltd@gmail.com" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                <Mail className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase">Email us</p>
                <p className="font-semibold text-primary">nbecompanyltd@gmail.com</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceBar;
