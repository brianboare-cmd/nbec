import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import hero3 from "@/assets/hero-3.jpg";
import serviceEng from "@/assets/service-engineering.jpg";
import serviceRe from "@/assets/service-realestate.jpg";
import serviceLog from "@/assets/service-logistics.jpg";
import serviceCon from "@/assets/service-consulting.jpg";
import serviceBuilding from "@/assets/service-building.jpg";
import serviceSoil from "@/assets/service-soil.jpg";
import serviceOilgas from "@/assets/service-oilgas.jpg";
import serviceEnvironmental from "@/assets/service-environmental.jpg";
import serviceUrban from "@/assets/service-urban.jpg";
import serviceMachines from "@/assets/service-machines.jpg";
import serviceCivil from "@/assets/service-civil.jpg";
import serviceGoods from "@/assets/service-goods.jpg";
import serviceTrucks from "@/assets/service-trucks.jpg";

const departments = [
  {
    name: "Engineering & Construction",
    description: "Comprehensive engineering design and construction management services for infrastructure and building projects.",
    image: serviceEng,
    services: [
      { title: "Architectural/Structural Engineering", link: "/services/architectural-structural" },
      { title: "Civil, Electrical/Mechanical Engineering", link: "/services/civil-electrical-mechanical" },
      { title: "Building Construction", link: "/services/building-construction" },
      { title: "Soil Engineering, Quantity/Land Surveying", link: "/services/soil-engineering-surveying" },
    ],
    image2: serviceCivil,
  },
  {
    name: "Environmental & Planning",
    description: "Sustainable development solutions including environmental management and urban planning.",
    image: serviceEnvironmental,
    services: [
      { title: "Environmental/Risk Management", link: "/services/environmental-risk" },
      { title: "Urban Planning/Development", link: "/services/urban-planning" },
      { title: "Oil/Gas, Mining", link: "/services/oil-gas-mining" },
    ],
    image2: serviceUrban,
  },
  {
    name: "Real Estate & Development",
    description: "End-to-end real estate development from land acquisition to project delivery.",
    image: serviceRe,
    services: [
      { title: "Real Estate Development", link: "/services/real-estate" },
    ],
    image2: serviceBuilding,
  },
  {
    name: "Logistics & Equipment",
    description: "Transport, logistics and heavy equipment solutions for industrial and commercial clients.",
    image: serviceLog,
    services: [
      { title: "Logistics/Transport", link: "/services/logistics-transport" },
      { title: "Import of Cars/Heavy Duty Machines", link: "/services/import-cars-machines" },
      { title: "Sales/Hiring of Cars, Trucks/Heavy Equipment", link: "/services/sales-hiring-equipment" },
      { title: "General Goods/Services", link: "/services/general-goods-services" },
    ],
    image2: serviceTrucks,
  },
  {
    name: "Consulting & Training",
    description: "Professional consulting and manpower development services for organizational growth.",
    image: serviceCon,
    services: [
      { title: "Manpower Training/Development Consult.", link: "/services/manpower-consulting" },
    ],
    image2: serviceSoil,
  },
];

const Departments = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="relative h-[50vh] min-h-[300px]">
        <img src={hero3} alt="Departments" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/60" />
        <div className="relative z-10 flex items-end h-full pb-12">
          <div className="container">
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary-foreground">Our Departments</h1>
            <p className="mt-2 text-primary-foreground/70 text-lg">Organized expertise across multiple disciplines</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="space-y-16">
            {departments.map((dept, index) => (
              <div key={dept.name} className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? "md:[direction:rtl]" : ""}`}>
                <div className={index % 2 !== 0 ? "md:[direction:ltr]" : ""}>
                  <h2 className="text-2xl md:text-3xl font-bold font-heading text-primary">{dept.name}</h2>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{dept.description}</p>
                  <div className="mt-6 space-y-2">
                    {dept.services.map((service) => (
                      <Link
                        key={service.title}
                        to={service.link}
                        className="flex items-center gap-3 p-3 bg-section-bg rounded-lg border-l-4 border-secondary hover:bg-muted transition-colors"
                      >
                        <span className="w-2 h-2 bg-secondary rounded-full shrink-0" />
                        <span className="text-foreground font-medium text-sm">{service.title}</span>
                        <span className="ml-auto text-secondary text-sm">→</span>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className={`aspect-[4/3] overflow-hidden rounded-lg ${index % 2 !== 0 ? "md:[direction:ltr]" : ""}`}>
                  <img src={dept.image} alt={dept.name} loading="lazy" className="w-full h-full object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary">
        <div className="container max-w-3xl text-center">
          <h2 className="section-heading-light">Ready to <span className="text-secondary">Work Together?</span></h2>
          <p className="mt-4 text-primary-foreground/70">Contact us to discuss your project needs and how our departments can serve you.</p>
          <Link to="/contact" className="inline-flex mt-8 bg-secondary px-8 py-3 text-secondary-foreground font-semibold rounded-full hover:bg-orange-hover transition-colors">
            Get in Touch →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Departments;
