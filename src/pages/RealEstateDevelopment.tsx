import ServicePageTemplate from "@/components/ServicePageTemplate";
import serviceRe from "@/assets/service-realestate.jpg";

const RealEstateDevelopment = () => (
  <ServicePageTemplate
    title="Real Estate Development"
    breadcrumb="Real Estate Development"
    heroImage={serviceRe}
    contentImage={serviceRe}
    sectionLabel="Real Estate"
    heading="Developing"
    headingHighlight="Communities"
    description={[
      "NBEC's Real Estate Development unit transforms visions into thriving communities. From residential estates to commercial complexes, we handle every phase — site selection, feasibility studies, design, construction, and property management.",
      "Our approach combines deep market knowledge with innovative design to create developments that deliver lasting value for investors, occupants, and surrounding communities alike.",
    ]}
    offerings={[
      "Residential Estate Development",
      "Commercial Property Development",
      "Land Acquisition & Due Diligence",
      "Feasibility Studies & Market Analysis",
      "Urban Planning & Development",
      "Property Management",
    ]}
    ctaHeading="Start Your"
    ctaHighlight="Project"
    ctaText="Let us bring your real estate vision to life."
  />
);

export default RealEstateDevelopment;
