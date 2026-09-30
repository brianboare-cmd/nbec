import ServicePageTemplate from "@/components/ServicePageTemplate";
import serviceLog from "@/assets/service-logistics.jpg";

const ImportCarsHeavyMachines = () => (
  <ServicePageTemplate
    title="Import of Cars/Heavy Duty Machines"
    breadcrumb="Import of Cars/Heavy Duty Machines"
    heroImage={serviceLog}
    contentImage={serviceLog}
    sectionLabel="Imports"
    heading="Global"
    headingHighlight="Sourcing"
    description={[
      "NBEC facilitates the import of cars, trucks, and heavy-duty machinery from international markets. We handle procurement, shipping, customs clearance, and delivery to ensure clients receive quality equipment at competitive prices.",
      "Our established global supplier network and logistics expertise ensure timely delivery of vehicles and machinery for construction, mining, and industrial operations.",
    ]}
    offerings={[
      "Vehicle Importation & Procurement",
      "Heavy Machinery Sourcing",
      "Customs Clearance & Documentation",
      "Shipping & Freight Management",
      "Equipment Inspection & Quality Control",
      "After-Sales Support & Parts Supply",
    ]}
    ctaHeading="Import"
    ctaHighlight="Equipment"
    ctaText="Source quality vehicles and machinery through our global network."
  />
);

export default ImportCarsHeavyMachines;
