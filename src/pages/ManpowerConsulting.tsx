import ServicePageTemplate from "@/components/ServicePageTemplate";
import serviceCon from "@/assets/service-consulting.jpg";

const ManpowerConsulting = () => (
  <ServicePageTemplate
    title="Manpower Training/Development Consulting"
    breadcrumb="Manpower Consulting"
    heroImage={serviceCon}
    contentImage={serviceCon}
    sectionLabel="Consulting"
    heading="Empowering"
    headingHighlight="People"
    description={[
      "NBEC's Manpower Consulting unit focuses on workforce development, recruitment, and organizational capacity building. We identify exceptional talent, develop their skills, and create environments that foster growth and high performance.",
      "We take a consistent approach to recruiting and developing people regardless of background, ensuring we deliver the right team with the experience and expertise to every client.",
    ]}
    offerings={[
      "Workforce Recruitment & Placement",
      "Manpower Training & Development",
      "Organizational Consulting",
      "Technical Skills Assessment",
      "Management Advisory Services",
      "Procurement Consulting",
    ]}
    ctaHeading="Build Your"
    ctaHighlight="Team"
    ctaText="Partner with us for expert workforce and consulting solutions."
  />
);

export default ManpowerConsulting;
