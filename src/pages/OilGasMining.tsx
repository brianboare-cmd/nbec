import ServicePageTemplate from "@/components/ServicePageTemplate";
import serviceEng from "@/assets/service-engineering.jpg";

const OilGasMining = () => (
  <ServicePageTemplate
    title="Oil/Gas, Mining"
    breadcrumb="Oil/Gas, Mining"
    heroImage={serviceEng}
    contentImage={serviceEng}
    sectionLabel="Energy & Mining"
    heading="Powering"
    headingHighlight="Industries"
    description={[
      "NBEC provides specialized engineering and consulting services for the oil, gas, and mining sectors. Our expertise covers upstream and downstream operations, facility construction, and mining infrastructure development.",
      "We deliver solutions that maximize resource extraction efficiency while maintaining the highest safety and environmental standards.",
    ]}
    offerings={[
      "Oil & Gas Facility Construction",
      "Pipeline Engineering & Installation",
      "Mining Infrastructure Development",
      "Facility Maintenance & Upgrades",
      "Safety & Compliance Consulting",
      "Equipment Supply & Logistics",
    ]}
    ctaHeading="Energy"
    ctaHighlight="Solutions"
    ctaText="Contact us for expert oil, gas, and mining engineering services."
  />
);

export default OilGasMining;
