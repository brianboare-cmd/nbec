import ServicePageTemplate from "@/components/ServicePageTemplate";
import serviceRe from "@/assets/service-realestate.jpg";

const UrbanPlanningDevelopment = () => (
  <ServicePageTemplate
    title="Urban Planning/Development"
    breadcrumb="Urban Planning/Development"
    heroImage={serviceRe}
    contentImage={serviceRe}
    sectionLabel="Planning"
    heading="Shaping"
    headingHighlight="Cities"
    description={[
      "Our Urban Planning and Development unit creates sustainable, livable urban spaces. We work with government agencies, developers, and communities to design master plans that balance growth with quality of life.",
      "From zoning and land-use planning to infrastructure layout and community design, we deliver comprehensive planning solutions for urban and peri-urban areas.",
    ]}
    offerings={[
      "Master Planning & Urban Design",
      "Land-Use Planning & Zoning",
      "Infrastructure Layout Planning",
      "Community Development Plans",
      "Transportation Planning",
      "Development Feasibility Studies",
    ]}
    ctaHeading="Plan Your"
    ctaHighlight="Community"
    ctaText="Let us help you design sustainable urban spaces."
  />
);

export default UrbanPlanningDevelopment;
