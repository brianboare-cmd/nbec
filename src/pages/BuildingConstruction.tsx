import ServicePageTemplate from "@/components/ServicePageTemplate";
import hero2 from "@/assets/hero-2.jpg";

const BuildingConstruction = () => (
  <ServicePageTemplate
    title="Building Construction"
    breadcrumb="Building Construction"
    heroImage={hero2}
    contentImage={hero2}
    sectionLabel="Construction"
    heading="Building"
    headingHighlight="Excellence"
    description={[
      "NBEC's Building Construction division handles projects from groundbreaking to handover. We specialize in residential, commercial, institutional, and industrial construction with a commitment to quality, safety, and timely delivery.",
      "Our experienced construction teams utilize modern techniques and equipment to deliver projects that exceed client expectations while adhering to budget constraints.",
    ]}
    offerings={[
      "Residential Building Construction",
      "Commercial & Office Buildings",
      "Industrial Facilities",
      "Institutional Buildings",
      "Interior Finishing & Fit-Out",
      "Construction Project Supervision",
    ]}
    ctaHeading="Ready to"
    ctaHighlight="Build?"
    ctaText="Contact us to start your next construction project."
  />
);

export default BuildingConstruction;
