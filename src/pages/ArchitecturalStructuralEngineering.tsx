import ServicePageTemplate from "@/components/ServicePageTemplate";
import serviceEng from "@/assets/service-engineering.jpg";

const ArchitecturalStructuralEngineering = () => (
  <ServicePageTemplate
    title="Architectural/Structural Engineering"
    breadcrumb="Architectural/Structural Engineering"
    heroImage={serviceEng}
    contentImage={serviceEng}
    sectionLabel="Our Expertise"
    heading="Design &"
    headingHighlight="Structure"
    description={[
      "NBEC's Architectural and Structural Engineering unit delivers innovative design solutions that combine aesthetics with structural integrity. Our team of architects and structural engineers work collaboratively to create buildings and structures that are safe, functional, and visually striking.",
      "From concept design to detailed engineering drawings, we ensure every project meets international standards while reflecting the unique vision of our clients.",
    ]}
    offerings={[
      "Architectural Design & Planning",
      "Structural Analysis & Design",
      "Building Information Modeling (BIM)",
      "Renovation & Retrofit Design",
      "Foundation Engineering",
      "Construction Documentation",
    ]}
    ctaHeading="Start Your"
    ctaHighlight="Design"
    ctaText="Contact us for expert architectural and structural engineering services."
  />
);

export default ArchitecturalStructuralEngineering;
