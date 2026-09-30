import ServicePageTemplate from "@/components/ServicePageTemplate";
import hero3 from "@/assets/hero-3.jpg";

const SoilEngineeringSurveying = () => (
  <ServicePageTemplate
    title="Soil Engineering, Quantity/Land Surveying"
    breadcrumb="Soil Engineering & Surveying"
    heroImage={hero3}
    contentImage={hero3}
    sectionLabel="Surveying"
    heading="Ground"
    headingHighlight="Truth"
    description={[
      "Our Soil Engineering and Surveying unit provides essential geotechnical investigations, quantity surveying, and land surveying services that form the foundation of every successful project.",
      "We deploy advanced survey equipment and laboratory testing to deliver accurate data that informs design decisions, cost estimates, and construction planning.",
    ]}
    offerings={[
      "Geotechnical Site Investigations",
      "Soil Testing & Analysis",
      "Quantity Surveying & Cost Estimation",
      "Topographic & Land Surveying",
      "Foundation Recommendations",
      "Bill of Quantities Preparation",
    ]}
    ctaHeading="Need Site"
    ctaHighlight="Analysis?"
    ctaText="Get accurate geotechnical and surveying data for your project."
  />
);

export default SoilEngineeringSurveying;
