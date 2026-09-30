import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

interface ServicePageTemplateProps {
  title: string;
  breadcrumb: string;
  heroImage: string;
  sectionLabel: string;
  heading: string;
  headingHighlight: string;
  description: string[];
  offerings: string[];
  ctaHeading: string;
  ctaHighlight: string;
  ctaText: string;
  contentImage: string;
}

const ServicePageTemplate = ({
  title,
  breadcrumb,
  heroImage,
  sectionLabel,
  heading,
  headingHighlight,
  description,
  offerings,
  ctaHeading,
  ctaHighlight,
  ctaText,
  contentImage,
}: ServicePageTemplateProps) => {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="relative pt-32 pb-20">
        <img src={heroImage} alt={title} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/80" />
        <div className="relative z-10 container text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary-foreground">{title}</h1>
          <p className="mt-4 text-primary-foreground/70">Home / Services / {breadcrumb}</p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="section-label flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary" />
                {sectionLabel}
              </span>
              <h2 className="section-heading mt-4">{heading} <span className="text-secondary">{headingHighlight}</span></h2>
              {description.map((p, i) => (
                <p key={i} className="mt-4 text-muted-foreground leading-relaxed">{p}</p>
              ))}
            </div>
            <div className="aspect-[4/3] overflow-hidden">
              <img src={contentImage} alt={title} loading="lazy" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-section-bg">
        <div className="container max-w-5xl">
          <h2 className="section-heading text-center">What We <span className="text-secondary">Offer</span></h2>
          <div className="grid sm:grid-cols-2 gap-4 mt-12">
            {offerings.map((item) => (
              <div key={item} className="flex items-center gap-3 bg-background p-4 border-l-4 border-secondary">
                <span className="w-2 h-2 bg-secondary rounded-full shrink-0" />
                <span className="text-foreground font-medium text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary">
        <div className="container max-w-3xl text-center">
          <h2 className="section-heading-light">{ctaHeading} <span className="text-secondary">{ctaHighlight}</span></h2>
          <p className="mt-4 text-primary-foreground/70">{ctaText}</p>
          <Link to="/contact" className="inline-flex mt-8 bg-secondary px-8 py-3 text-secondary-foreground font-semibold uppercase tracking-wider hover:bg-orange-hover transition-colors">
            Get in Touch →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicePageTemplate;
