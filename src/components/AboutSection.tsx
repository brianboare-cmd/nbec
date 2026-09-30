import { Link } from "react-router-dom";

const AboutSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <span className="section-label flex items-center gap-2">
          <span className="w-2 h-2 bg-secondary rounded-full" />
          Know us more
        </span>

        <div className="grid md:grid-cols-2 gap-12 mt-8">
          <div>
            <h2 className="section-heading">About Us</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              NBEC Engineering consultancy is a forward-thinking engineering design office dedicated to delivering innovative, high-quality solutions across a wide range of industries. With a team of skilled professionals, we specialize in providing comprehensive engineering services that encompass concept development, detailed design, and project management. Our approach combines technical expertise with creative problem-solving to meet the unique challenges of each project, ensuring efficiency, sustainability, and client satisfaction.
            </p>
          </div>

          <div className="space-y-6">
            <div className="border-l-4 border-secondary pl-6 py-4 bg-section-bg">
              <h3 className="text-xl font-bold font-heading text-primary">About NBEC Engineering</h3>
              <p className="mt-2 text-muted-foreground text-sm">
                Learn more about our company, vision, and mission
              </p>
              <Link to="/about" className="inline-block mt-3 text-secondary font-semibold text-sm hover:underline">
                Learn More →
              </Link>
            </div>

            <div className="border-l-4 border-secondary pl-6 py-4 bg-section-bg">
              <h3 className="text-xl font-bold font-heading text-primary">Why Choose Us</h3>
              <p className="mt-2 text-muted-foreground text-sm">
                Discover our core values and competitive advantages
              </p>
              <Link to="/about" className="inline-block mt-3 text-secondary font-semibold text-sm hover:underline">
                Explore features →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
