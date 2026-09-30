import ServicePageTemplate from "@/components/ServicePageTemplate";
import serviceLog from "@/assets/service-logistics.jpg";

const SalesHiringEquipment = () => (
  <ServicePageTemplate
    title="Sales/Hiring of Cars, Trucks & Heavy Equipment"
    breadcrumb="Sales/Hiring of Equipment"
    heroImage={serviceLog}
    contentImage={serviceLog}
    sectionLabel="Fleet Services"
    heading="Equipment"
    headingHighlight="Solutions"
    description={[
      "NBEC offers sales and hiring services for cars, trucks, and heavy equipment. Whether you need short-term rentals for a project or are looking to purchase, we provide flexible options with well-maintained vehicles and machinery.",
      "Our fleet includes a wide range of construction equipment, transport vehicles, and specialized machinery available for hire or purchase across Ghana and West Africa.",
    ]}
    offerings={[
      "Vehicle Sales & Leasing",
      "Heavy Equipment Hiring",
      "Truck & Haulage Services",
      "Equipment Maintenance & Servicing",
      "Operator Training & Support",
      "Fleet Management Solutions",
    ]}
    ctaHeading="Hire or"
    ctaHighlight="Buy"
    ctaText="Get access to quality vehicles and heavy equipment."
  />
);

export default SalesHiringEquipment;
