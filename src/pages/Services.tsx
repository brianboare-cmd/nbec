import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import hero3 from "@/assets/hero-3.jpg";
import serviceEngineering from "@/assets/service-engineering.jpg";
import serviceRealestate from "@/assets/service-realestate.jpg";
import serviceCivil from "@/assets/service-civil.jpg";
import serviceBuilding from "@/assets/service-building.jpg";
import serviceSoil from "@/assets/service-soil.jpg";
import serviceLogistics from "@/assets/service-logistics.jpg";
import serviceEnvironmental from "@/assets/service-environmental.jpg";
import serviceOilgas from "@/assets/service-oilgas.jpg";
import serviceUrban from "@/assets/service-urban.jpg";
import serviceMachines from "@/assets/service-machines.jpg";
import serviceGoods from "@/assets/service-goods.jpg";
import serviceTrucks from "@/assets/service-trucks.jpg";
import serviceConsulting from "@/assets/service-consulting.jpg";
import { contentApi, ServiceConfig } from "@/lib/contentApi";

// Fallback static data
const FALLBACK_SERVICES: ServiceConfig[] = [
  { id: "engineering-construction", name: "Engineering & Construction" },
  { id: "architectural-structural", name: "Architectural/Structural Engineering" },
  { id: "real-estate", name: "Real Estate Development" },
  { id: "civil-electrical-mechanical", name: "Civil, Electrical/Mechanical Engineering" },
  { id: "building-construction", name: "Building Construction" },
  { id: "soil-engineering-surveying", name: "Soil Engineering, Quantity/Land Surveying" },
  { id: "logistics-transport", name: "Logistics/Transport" },
  { id: "environmental-risk", name: "Environmental/Risk Management" },
  { id: "oil-gas-mining", name: "Oil/Gas, Mining" },
  { id: "urban-planning", name: "Urban Planning/Development" },
  { id: "import-cars-machines", name: "Import of Cars/Heavy Duty Machines" },
  { id: "general-goods-services", name: "General Goods/Services" },
  { id: "sales-hiring-equipment", name: "Sales/Hiring of Cars, Trucks/Heavy Equipment" },
  { id: "manpower-consulting", name: "Manpower Training/Development Consult." },
];

// Import assets so Vite includes the correct production URLs in the build.
const STATIC_IMAGES: Record<string, string> = {
  "engineering-construction": serviceEngineering,
  "architectural-structural": serviceEngineering,
  "real-estate": serviceRealestate,
  "civil-electrical-mechanical": serviceCivil,
  "building-construction": serviceBuilding,
  "soil-engineering-surveying": serviceSoil,
  "logistics-transport": serviceLogistics,
  "environmental-risk": serviceEnvironmental,
  "oil-gas-mining": serviceOilgas,
  "urban-planning": serviceUrban,
  "import-cars-machines": serviceMachines,
  "general-goods-services": serviceGoods,
  "sales-hiring-equipment": serviceTrucks,
  "manpower-consulting": serviceConsulting,
};

const Services = () => {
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
    <div className="min-h-screen">
      <Navbar />

      <section className="relative h-[50vh] min-h-[300px]">
        <img src={hero3} alt="Our Services" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/60" />
        <div className="relative z-10 flex items-end h-full pb-12">
          <div className="container">
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary-foreground">Our Services</h1>
            <p className="mt-2 text-primary-foreground/70 text-lg">Comprehensive Engineering & Consulting Solutions</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => {
              // Prefer the admin-managed carousel image, then use a bundled fallback.
              const imageUrl = service.carouselImage || STATIC_IMAGES[service.id] || serviceEngineering;
              return (
                <Link
                  key={service.id}
                  to={`/services/${service.id}`}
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
                  <div className="p-6">
                    <h3 className="text-lg font-bold font-heading text-primary">{service.name}</h3>
                    <span className="mt-3 inline-block text-secondary text-sm font-semibold">
                      Learn More →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
