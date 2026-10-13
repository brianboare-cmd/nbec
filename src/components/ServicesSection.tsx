import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { contentApi, ServiceConfig } from "@/lib/contentApi";
import serviceEng from "@/assets/service-engineering.jpg";
import serviceCon from "@/assets/service-consulting.jpg";
import serviceLog from "@/assets/service-logistics.jpg";
import serviceRe from "@/assets/service-realestate.jpg";
import serviceBuilding from "@/assets/service-building.jpg";
import serviceOilgas from "@/assets/service-oilgas.jpg";
import serviceUrban from "@/assets/service-urban.jpg";
import serviceMachines from "@/assets/service-machines.jpg";

// Fallback static services
const FALLBACK_SERVICES: ServiceConfig[] = [
  { id: "engineering-construction", name: "Engineering & Construction", link: "/services/engineering-construction" },
  { id: "real-estate", name: "Real Estate Development", link: "/services/real-estate" },
  { id: "logistics-transport", name: "Logistics & Transport", link: "/services/logistics-transport" },
  { id: "manpower-consulting", name: "Consultancy Services", link: "/services/manpower-consulting" },
  { id: "building-construction", name: "Building Construction", link: "/services/building-construction" },
  { id: "oil-gas-mining", name: "Oil/Gas, Mining", link: "/services/oil-gas-mining" },
  { id: "urban-planning", name: "Urban Planning", link: "/services/urban-planning" },
  { id: "import-cars-machines", name: "Heavy Duty Machines", link: "/services/import-cars-machines" },
];

const STATIC_IMAGES: Record<string, string> = {
  "engineering-construction": serviceEng,
  "real-estate": serviceRe,
  "logistics-transport": serviceLog,
  "manpower-consulting": serviceCon,
  "building-construction": serviceBuilding,
  "oil-gas-mining": serviceOilgas,
  "urban-planning": serviceUrban,
  "import-cars-machines": serviceMachines,
};

const ServicesSection = () => {
  const [services, setServices] = useState<ServiceConfig[]>(FALLBACK_SERVICES);

  useEffect(() => {
    contentApi
      .getServices()
      .then((remote) => {
        if (remote && remote.length > 0) {
          const merged = FALLBACK_SERVICES.map((ds) => {
            const found = remote.find((r: ServiceConfig) => r.id === ds.id || (ds.id === "engineering-construction" && /engineering|construction/i.test(r.name)));
            return found ? { ...ds, ...found } : ds;
          });
          setServices(merged);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <span className="section-label flex items-center gap-2">
          <span className="w-2 h-2 bg-secondary rounded-full" />
          What we do
        </span>
        <h2 className="section-heading mt-4">Our Services</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          {services.map((service) => {
            const imageUrl = service.iconImage || STATIC_IMAGES[service.id] || serviceEng;
            return (
              <Link
                key={service.id}
                to={service.link}
                className="group overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow bg-background border border-border"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={imageUrl}
                    alt={service.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold font-heading text-primary">
                    {service.name}
                  </h3>
                  <span className="mt-2 inline-block text-secondary text-xs font-semibold">
                    Read More →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-secondary px-8 py-3 text-secondary-foreground font-semibold rounded-full hover:bg-orange-hover transition-colors"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;