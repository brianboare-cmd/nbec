import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import hero3 from "@/assets/hero-3.jpg";
import serviceEng from "@/assets/service-engineering.jpg";
import serviceRe from "@/assets/service-realestate.jpg";
import serviceCon from "@/assets/service-consulting.jpg";
import serviceLog from "@/assets/service-logistics.jpg";
import serviceBuilding from "@/assets/service-building.jpg";
import serviceOilgas from "@/assets/service-oilgas.jpg";
import serviceUrban from "@/assets/service-urban.jpg";
import serviceMachines from "@/assets/service-machines.jpg";
import { contentApi, ServiceConfig } from "@/lib/contentApi";

// Fallback static data for services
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

const STATIC_IMAGES: Record<string, string> = {
  "engineering-construction": serviceEng,
  "architectural-structural": serviceEng,
  "real-estate": serviceRe,
  "civil-electrical-mechanical": serviceEng,
  "building-construction": serviceBuilding,
  "soil-engineering-surveying": serviceEng,
  "logistics-transport": serviceLog,
  "environmental-risk": serviceEng,
  "oil-gas-mining": serviceOilgas,
  "urban-planning": serviceUrban,
  "import-cars-machines": serviceMachines,
  "general-goods-services": serviceEng,
  "sales-hiring-equipment": serviceMachines,
  "manpower-consulting": serviceCon,
};

const SERVICE_CONTENT: Record<string, {
  sectionLabel: string;
  heading: string;
  headingHighlight: string;
  description: string[];
  offerings: string[];
  ctaHeading: string;
  ctaHighlight: string;
  ctaText: string;
  contentImage: string;
}> = {
  "architectural-structural": {
    sectionLabel: "Our Expertise",
    heading: "Building the",
    headingHighlight: "Future",
    description: [
      "NBEC delivers comprehensive engineering and construction services covering the full project lifecycle — from concept design through to final delivery. Our team of structural engineers, architects, and construction specialists work collaboratively to ensure every project meets the highest standards of quality, safety, and efficiency.",
      "We leverage the latest technology, experienced professionals, and a detailed development plan for each project from start to end.",
    ],
    offerings: [
      "Architectural Design & Planning",
      "Structural Engineering",
      "Civil Engineering",
      "Electrical & Mechanical Engineering",
      "Building Construction",
      "Project Management & Supervision",
    ],
    ctaHeading: "Ready to Build",
    ctaHighlight: "Together?",
    ctaText: "Contact us to discuss your next engineering or construction project.",
    contentImage: "/src/assets/hero-2.jpg",
  },
  "real-estate": {
    sectionLabel: "Our Approach",
    heading: "Creating",
    headingHighlight: "Spaces",
    description: [
      "NBEC's real estate development division transforms visions into tangible assets. From residential communities to commercial complexes, we handle every phase — land acquisition, feasibility studies, design, construction, and property management.",
      "Our integrated approach ensures optimal value creation for investors and end-users alike.",
    ],
    offerings: [
      "Residential Development",
      "Commercial Property Development",
      "Mixed-Use Projects",
      "Property Management",
      "Feasibility Studies & Market Analysis",
      "Land Acquisition & Due Diligence",
    ],
    ctaHeading: "Ready to Develop",
    ctaHighlight: "Your Vision?",
    ctaText: "Let's discuss your real estate development project.",
    contentImage: "/src/assets/hero-2.jpg",
  },
  "civil-electrical-mechanical": {
    sectionLabel: "Our Capabilities",
    heading: "Engineering",
    headingHighlight: "Excellence",
    description: [
      "Our civil, electrical, and mechanical engineering teams deliver integrated infrastructure solutions. From roads and drainage to power systems and HVAC, we provide end-to-end engineering services that power communities and industries.",
    ],
    offerings: [
      "Road & Highway Engineering",
      "Drainage & Sewerage Systems",
      "Water Supply & Treatment",
      "Electrical Power Distribution",
      "Mechanical Systems (HVAC, Plumbing)",
      "Building Services Engineering",
    ],
    ctaHeading: "Engineer Your",
    ctaHighlight: "Success",
    ctaText: "Partner with us for your infrastructure engineering needs.",
    contentImage: "/src/assets/hero-2.jpg",
  },
  "building-construction": {
    sectionLabel: "Our Services",
    heading: "Quality",
    headingHighlight: "Construction",
    description: [
      "From groundbreaking to handover, NBEC delivers construction excellence. Our experienced construction managers and skilled workforce ensure projects are completed on time, within budget, and to the highest quality standards.",
    ],
    offerings: [
      "Residential Construction",
      "Commercial Construction",
      "Industrial Facilities",
      "Renovations & Refurbishments",
      "Project Management",
      "Quality Assurance & Control",
    ],
    ctaHeading: "Build with",
    ctaHighlight: "Confidence",
    ctaText: "Start your construction project with our expert team.",
    contentImage: "/src/assets/hero-2.jpg",
  },
  "soil-engineering-surveying": {
    sectionLabel: "Our Services",
    heading: "Precision in",
    headingHighlight: "Surveying",
    description: [
      "Accurate geotechnical and surveying services are the foundation of every successful project. Our team provides soil testing, quantity surveying, and land surveying to ensure your project starts on solid ground.",
    ],
    offerings: [
      "Geotechnical Investigations",
      "Soil Testing & Analysis",
      "Quantity Surveying & Cost Estimation",
      "Land & Topographical Surveying",
      "Construction Setting Out",
      "Monitoring & Instrumentation",
    ],
    ctaHeading: "Ground Your Project",
    ctaHighlight: "in Accuracy",
    ctaText: "Get reliable geotechnical and surveying data for your project.",
    contentImage: "/src/assets/hero-2.jpg",
  },
  "logistics-transport": {
    sectionLabel: "Our Services",
    heading: "Moving",
    headingHighlight: "Progress",
    description: [
      "NBEC's logistics and transport division keeps supply chains moving. With a modern fleet and experienced logistics managers, we provide reliable transportation, warehousing, and supply chain solutions across Ghana and beyond.",
    ],
    offerings: [
      "Freight Transportation",
      "Warehousing & Distribution",
      "Supply Chain Management",
      "Fleet Management",
      "Customs Clearance",
      "Last-Mile Delivery",
    ],
    ctaHeading: "Streamline Your",
    ctaHighlight: "Logistics",
    ctaText: "Optimize your supply chain with our logistics solutions.",
    contentImage: "/src/assets/hero-2.jpg",
  },
  "environmental-risk": {
    sectionLabel: "Our Services",
    heading: "Managing",
    headingHighlight: "Risk",
    description: [
      "Environmental compliance and risk management are critical for sustainable development. Our experts provide environmental impact assessments, risk audits, and management plans to protect your project and the environment.",
    ],
    offerings: [
      "Environmental Impact Assessment (EIA)",
      "Environmental Audits",
      "Risk Assessment & Management",
      "Waste Management Planning",
      "Regulatory Compliance",
      "Sustainability Consulting",
    ],
    ctaHeading: "Protect Your Project &",
    ctaHighlight: "the Environment",
    ctaText: "Ensure environmental compliance and risk mitigation.",
    contentImage: "/src/assets/hero-2.jpg",
  },
  "oil-gas-mining": {
    sectionLabel: "Our Services",
    heading: "Powering",
    headingHighlight: "Industries",
    description: [
      "NBEC provides specialized engineering and support services for the oil, gas, and mining sectors. Our expertise covers upstream, midstream, and downstream operations, ensuring safe and efficient project execution.",
    ],
    offerings: [
      "Oil & Gas Facility Engineering",
      "Mining Infrastructure Development",
      "Pipeline Engineering",
      "Process Plant Design",
      "HSE Management",
      "Maintenance & Operations Support",
    ],
    ctaHeading: "Fuel Your",
    ctaHighlight: "Operations",
    ctaText: "Partner with us for your oil, gas, or mining project.",
    contentImage: "/src/assets/hero-2.jpg",
  },
  "urban-planning": {
    sectionLabel: "Our Services",
    heading: "Shaping",
    headingHighlight: "Communities",
    description: [
      "Our urban planning and development team creates sustainable, livable communities. From master planning to zoning and infrastructure design, we help cities and developers build for the future.",
    ],
    offerings: [
      "Master Planning",
      "Urban Design",
      "Zoning & Land Use Planning",
      "Transportation Planning",
      "Infrastructure Planning",
      "Community Engagement",
    ],
    ctaHeading: "Plan for the",
    ctaHighlight: "Future",
    ctaText: "Create sustainable urban environments with our planning expertise.",
    contentImage: "/src/assets/hero-2.jpg",
  },
  "import-cars-machines": {
    sectionLabel: "Our Services",
    heading: "Importing",
    headingHighlight: "Excellence",
    description: [
      "NBEC facilitates the import of quality vehicles and heavy machinery. We handle the entire process — sourcing, procurement, shipping, customs clearance, and delivery — ensuring you get the right equipment for your operations.",
    ],
    offerings: [
      "Vehicle Sourcing & Procurement",
      "Heavy Machinery Import",
      "Shipping & Logistics Coordination",
      "Customs Clearance & Compliance",
      "Pre-shipment Inspection",
      "After-sales Support",
    ],
    ctaHeading: "Equip Your",
    ctaHighlight: "Operations",
    ctaText: "Source reliable vehicles and machinery through our import services.",
    contentImage: "/src/assets/hero-2.jpg",
  },
  "general-goods-services": {
    sectionLabel: "Our Services",
    heading: "Comprehensive",
    headingHighlight: "Supply",
    description: [
      "NBEC supplies general goods and services to support your business operations. From office supplies to industrial materials, we provide reliable procurement and delivery services.",
    ],
    offerings: [
      "Office & Industrial Supplies",
      "Procurement Services",
      "Inventory Management",
      "Vendor Management",
      "Logistics & Delivery",
      "Quality Assurance",
    ],
    ctaHeading: "Simplify Your",
    ctaHighlight: "Procurement",
    ctaText: "Streamline your supply chain with our goods and services.",
    contentImage: "/src/assets/hero-2.jpg",
  },
  "sales-hiring-equipment": {
    sectionLabel: "Our Services",
    heading: "Flexible Equipment",
    headingHighlight: "Solutions",
    description: [
      "Whether you need to buy or hire, NBEC offers a wide range of vehicles, trucks, and heavy equipment. Flexible terms, competitive rates, and well-maintained assets ensure your operations never stop.",
    ],
    offerings: [
      "Vehicle Sales",
      "Truck & Heavy Equipment Hire",
      "Short & Long-term Leasing",
      "Maintenance & Servicing",
      "Operator Provision",
      "Fleet Management",
    ],
    ctaHeading: "Get the Equipment",
    ctaHighlight: "You Need",
    ctaText: "Flexible sales and hire options for your fleet requirements.",
    contentImage: "/src/assets/hero-2.jpg",
  },
  "manpower-consulting": {
    sectionLabel: "Our Services",
    heading: "Building",
    headingHighlight: "Capacity",
    description: [
      "NBEC's manpower training and development consulting helps organizations build skilled, productive teams. We design and deliver customized training programs, organizational development, and HR consulting services.",
    ],
    offerings: [
      "Training Needs Analysis",
      "Custom Training Programs",
      "Leadership Development",
      "Organizational Development",
      "HR Consulting & Advisory",
      "Competency Assessment",
    ],
    ctaHeading: "Invest in Your",
    ctaHighlight: "People",
    ctaText: "Develop your workforce with our training and consulting services.",
    contentImage: "/src/assets/hero-2.jpg",
  },
};

const ServiceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [service, setService] = useState<ServiceConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id) return;

    // First try to get from API
    contentApi
      .getServices()
      .then((remote) => {
        const found = remote?.find((r: ServiceConfig) => r.id === id || (id === "engineering-construction" && /engineering|construction/i.test(r.name)));
        if (found) {
          setService(found);
        } else {
          // Use fallback
          const fallback = FALLBACK_SERVICES.find((s) => s.id === id);
          setService(fallback || null);
        }
      })
      .catch(() => {
        // Use fallback on error
        const fallback = FALLBACK_SERVICES.find((s) => s.id === id);
        setService(fallback || null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-secondary border-t-transparent" />
      </div>
    );
  }

  if (!service || error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-primary">Service not found</h1>
          <Link to="/services" className="mt-4 inline-block text-secondary hover:underline">
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  const content = SERVICE_CONTENT[service.id] || (service.id === "engineering-construction" ? SERVICE_CONTENT["architectural-structural"] : SERVICE_CONTENT["architectural-structural"]);
  const imageUrl = service.carouselImage || STATIC_IMAGES[service.id] || STATIC_IMAGES["architectural-structural"];
  const iconUrl = service.iconImage || imageUrl;

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="relative pt-32 pb-20">
        <img src={imageUrl} alt={service.name} className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-navy-dark/80" />
        <div className="relative z-10 container text-center">
          {service.iconImage && (
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-white/30 bg-white/10 p-2 shadow-lg backdrop-blur-sm md:h-24 md:w-24">
              <img src={iconUrl} alt={`${service.name} icon`} className="h-full w-full object-contain" />
            </div>
          )}
          <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary-foreground">{service.name}</h1>
          <p className="mt-4 text-primary-foreground/70">Home / Services / {service.name}</p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="section-label flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary" />
                {content.sectionLabel}
              </span>
              <h2 className="section-heading mt-4">{content.heading} <span className="text-secondary">{content.headingHighlight}</span></h2>
              {content.description.map((p, i) => (
                <p key={i} className="mt-4 text-muted-foreground leading-relaxed">{p}</p>
              ))}
            </div>
            <div className="aspect-[4/3] overflow-hidden">
              <img src={content.contentImage} alt={service.name} loading="lazy" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-section-bg">
        <div className="container max-w-5xl">
          <h2 className="section-heading text-center">What We <span className="text-secondary">Offer</span></h2>
          <div className="grid sm:grid-cols-2 gap-4 mt-12">
            {content.offerings.map((item) => (
              <div key={item} className="flex items-center gap-3 bg-background p-4 border-l-4 border-secondary">
                <span className="w-2 h-2 bg-secondary rounded-full shrink-0" />
                <span className="text-foreground font-medium text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {(service.pageImages?.length || 0) > 0 && (
        <section className="py-20 bg-background">
          <div className="container max-w-5xl">
            <h2 className="section-heading text-center">Service <span className="text-secondary">Gallery</span></h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              {service.pageImages.map((img, idx) => (
                <div key={idx} className="aspect-video overflow-hidden rounded-lg">
                  <img src={img} alt={`${service.name} gallery ${idx + 1}`} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-primary">
        <div className="container max-w-3xl text-center">
          <h2 className="section-heading-light">{content.ctaHeading} <span className="text-secondary">{content.ctaHighlight}</span></h2>
          <p className="mt-4 text-primary-foreground/70">{content.ctaText}</p>
          <Link to="/contact" className="inline-flex mt-8 bg-secondary px-8 py-3 text-secondary-foreground font-semibold uppercase tracking-wider hover:bg-orange-hover transition-colors">
            Get in Touch →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceDetail;