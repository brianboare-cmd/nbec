import ServicePageTemplate from "@/components/ServicePageTemplate";
import serviceLog from "@/assets/service-logistics.jpg";

const LogisticsTransport = () => (
  <ServicePageTemplate
    title="Logistics & Transport"
    breadcrumb="Logistics & Transport"
    heroImage={serviceLog}
    contentImage={serviceLog}
    sectionLabel="Logistics"
    heading="Moving Progress"
    headingHighlight="Forward"
    description={[
      "NBEC's Logistics & Transport division provides efficient supply chain and transportation solutions tailored to the needs of construction, industrial, and commercial operations.",
      "Our logistics expertise ensures that materials, equipment, and machinery reach project sites on time and in optimal condition — keeping your projects on schedule and within budget.",
    ]}
    offerings={[
      "Fleet Management & Operations",
      "Heavy Equipment Transport",
      "Material & Supply Chain Logistics",
      "Import of Cars & Heavy Duty Machines",
      "Sales & Hiring of Trucks & Equipment",
      "Cross-border Transport Solutions",
    ]}
    ctaHeading="Need Logistics"
    ctaHighlight="Support?"
    ctaText="Get in touch for reliable transport and logistics solutions."
  />
);

export default LogisticsTransport;
