import ServicePageTemplate from "@/components/ServicePageTemplate";
import hero2 from "@/assets/hero-2.jpg";

const EnvironmentalRiskManagement = () => (
  <ServicePageTemplate
    title="Environmental/Risk Management"
    breadcrumb="Environmental/Risk Management"
    heroImage={hero2}
    contentImage={hero2}
    sectionLabel="Environment"
    heading="Sustainable"
    headingHighlight="Solutions"
    description={[
      "NBEC's Environmental and Risk Management unit helps clients navigate environmental regulations, assess project risks, and implement sustainable practices throughout the project lifecycle.",
      "We provide environmental impact assessments, risk analysis, and mitigation strategies that protect both our clients' investments and the natural environment.",
    ]}
    offerings={[
      "Environmental Impact Assessments (EIA)",
      "Risk Assessment & Mitigation",
      "Environmental Compliance Audits",
      "Waste Management Planning",
      "Health, Safety & Environment (HSE)",
      "Sustainability Consulting",
    ]}
    ctaHeading="Manage Your"
    ctaHighlight="Risk"
    ctaText="Partner with us for comprehensive environmental and risk management."
  />
);

export default EnvironmentalRiskManagement;
