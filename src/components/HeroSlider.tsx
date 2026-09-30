import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import serviceEng from "@/assets/service-engineering.jpg";
import serviceRe from "@/assets/service-realestate.jpg";
import serviceLog from "@/assets/service-logistics.jpg";
import serviceCon from "@/assets/service-consulting.jpg";
import serviceBuilding from "@/assets/service-building.jpg";
import serviceOilgas from "@/assets/service-oilgas.jpg";
import serviceUrban from "@/assets/service-urban.jpg";
import nbecStaff1 from "@/assets/nbec-staff-1.jpeg";
import nbecStaff2 from "@/assets/nbec-staff-2.jpg";

const slides = [
  {
    image: nbecStaff1,
    heading: "Structures Symbolise\nHuman Ambition",
    subtitle: "Building the future through innovative engineering",
    link: "/services",
    objectPosition: "left",
  },
  {
    image: serviceEng,
    heading: "Architectural &\nStructural Engineering",
    subtitle: "Designing structures that stand the test of time",
    link: "/services/architectural-structural",
  },
  {
    image: serviceRe,
    heading: "Real Estate\nDevelopment",
    subtitle: "Creating spaces that inspire living and working",
    link: "/services/real-estate",
  },
  {
    image: serviceLog,
    heading: "Logistics &\nTransport",
    subtitle: "Moving progress forward with reliable supply chain solutions",
    link: "/services/logistics-transport",
  },
  {
    image: nbecStaff2,
    heading: "Building\nConstruction",
    subtitle: "Quality construction from groundbreaking to handover",
    link: "/services/building-construction",
  },
  {
    image: serviceBuilding,
    heading: "Civil, Electrical &\nMechanical Engineering",
    subtitle: "Comprehensive infrastructure engineering services",
    link: "/services/civil-electrical-mechanical",
  },
  {
    image: serviceOilgas,
    heading: "Oil/Gas &\nMining",
    subtitle: "Powering industries with specialized engineering solutions",
    link: "/services/oil-gas-mining",
  },
  {
    image: serviceUrban,
    heading: "Urban Planning &\nDevelopment",
    subtitle: "Shaping sustainable cities and communities",
    link: "/services/urban-planning",
  },
  {
    image: serviceCon,
    heading: "Manpower Training &\nConsulting",
    subtitle: "Building capacity through professional development",
    link: "/services/manpower-consulting",
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (dir: number) => {
    setCurrent((prev) => (prev + dir + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.heading}
            className={`w-full h-full object-cover ${slide.objectPosition === "left" ? "object-left" : ""}`}
            style={{ objectPosition: slide.objectPosition }}
            loading={i === 0 ? "eager" : "lazy"}
          />
          <div className="absolute inset-0 bg-navy-dark/50" />
        </div>
      ))}

      <div className="relative z-10 flex items-center h-full">
        <div className="container">
          <div key={current} className="animate-fade-in-up max-w-2xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-primary-foreground leading-[1.1] whitespace-pre-line">
              {slides[current].heading}
            </h1>
            <p className="mt-4 text-primary-foreground/80 text-lg md:text-xl">
              {slides[current].subtitle}
            </p>
            <Link
              to={slides[current].link}
              className="inline-flex items-center gap-2 mt-8 bg-secondary px-8 py-3 text-secondary-foreground font-semibold rounded-full hover:bg-orange-hover transition-colors"
            >
              Explore Our Services →
            </Link>
          </div>
        </div>
      </div>

      <button
        onClick={() => goTo(-1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-background/20 backdrop-blur-sm rounded-full flex items-center justify-center text-primary-foreground hover:bg-background/40 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => goTo(1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-background/20 backdrop-blur-sm rounded-full flex items-center justify-center text-primary-foreground hover:bg-background/40 transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === current ? "bg-secondary w-8" : "bg-primary-foreground/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
