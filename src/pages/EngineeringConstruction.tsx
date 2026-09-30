import ServicePageTemplate from "@/components/ServicePageTemplate";
import serviceEng from "@/assets/service-engineering.jpg";
import hero2 from "@/assets/hero-2.jpg";

const EngineeringConstruction = () => (
  <ServicePageTemplate
    title="Engineering & Construction"
    breadcrumb="Engineering & Construction"
    heroImage={serviceEng}
    contentImage={hero2}
    sectionLabel="Our Expertise"
    heading="Building the"
    headingHighlight="Future"
    description={[
      "NBEC delivers comprehensive engineering and construction services covering the full project lifecycle — from concept design through to final delivery. Our team of structural engineers, architects, and construction specialists work collaboratively to ensure every project meets the highest standards of quality, safety, and efficiency.",
      "We leverage the latest technology, experienced professionals, and a detailed development plan for each project from start to end.",
    ]}
    offerings={[
      "Architectural Design & Planning",
      "Structural Engineering",
      "Civil Engineering",
      "Electrical & Mechanical Engineering",
      "Building Construction",
      "Project Management & Supervision",
    ]}
    ctaHeading="Ready to Build"
    ctaHighlight="Together?"
    ctaText="Contact us to discuss your next engineering or construction project."
  />
);

export default EngineeringConstruction;
