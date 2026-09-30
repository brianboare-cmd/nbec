import ServicePageTemplate from "@/components/ServicePageTemplate";
import serviceEng from "@/assets/service-engineering.jpg";

const CivilElectricalMechanical = () => (
  <ServicePageTemplate
    title="Civil, Electrical/Mechanical Engineering"
    breadcrumb="Civil, Electrical/Mechanical Engineering"
    heroImage={serviceEng}
    contentImage={serviceEng}
    sectionLabel="Engineering"
    heading="Integrated"
    headingHighlight="Solutions"
    description={[
      "Our Civil, Electrical, and Mechanical Engineering division provides comprehensive multi-disciplinary engineering services. We design, plan, and execute civil infrastructure, electrical systems, and mechanical installations for projects of all scales.",
      "Our integrated approach ensures seamless coordination between disciplines, reducing costs and improving project delivery timelines.",
    ]}
    offerings={[
      "Civil Infrastructure Design",
      "Electrical Systems Design & Installation",
      "Mechanical Engineering & HVAC",
      "Road & Highway Engineering",
      "Water Supply & Drainage Systems",
      "Power Distribution Networks",
    ]}
    ctaHeading="Need Engineering"
    ctaHighlight="Support?"
    ctaText="Partner with us for multi-disciplinary engineering excellence."
  />
);

export default CivilElectricalMechanical;
