import ServicePageTemplate from "@/components/ServicePageTemplate";
import serviceCon from "@/assets/service-consulting.jpg";

const GeneralGoodsServices = () => (
  <ServicePageTemplate
    title="General Goods/Services"
    breadcrumb="General Goods/Services"
    heroImage={serviceCon}
    contentImage={serviceCon}
    sectionLabel="General"
    heading="Complete"
    headingHighlight="Supply"
    description={[
      "NBEC's General Goods and Services division provides a wide range of procurement and supply solutions for businesses and projects. From construction materials to office supplies, we ensure reliable sourcing and timely delivery.",
      "Our established vendor relationships and procurement expertise allow us to offer competitive pricing and quality assurance across all categories of goods and services.",
    ]}
    offerings={[
      "Construction Material Supply",
      "Industrial Equipment Procurement",
      "Office & Facility Supplies",
      "Vendor Management & Sourcing",
      "Supply Chain Coordination",
      "Quality Assurance & Inspection",
    ]}
    ctaHeading="Need"
    ctaHighlight="Supplies?"
    ctaText="Contact us for reliable goods and services procurement."
  />
);

export default GeneralGoodsServices;
