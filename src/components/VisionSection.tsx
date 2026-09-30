const values = ["Creative", "Innovative", "Ownership", "Collaboration", "Quality", "Efficiency", "Integrity"];

const VisionSection = () => {
  return (
    <section className="py-20 bg-section-bg">
      <div className="container">
        <span className="section-label flex items-center gap-2">
          <span className="w-2 h-2 bg-secondary rounded-full" />
          Explore Features
        </span>

        <h2 className="section-heading mt-4">Our Vision</h2>
        <p className="mt-4 text-muted-foreground max-w-4xl leading-relaxed">
          To build strong organization that transform life to be worthy and healthy through innovative works, ideas and services, whiles remains companion to inspire your future more than today.
        </p>

        <h3 className="section-heading mt-12">Our <span className="text-secondary">Values</span></h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-8">
          {values.map((value) => (
            <div
              key={value}
              className="bg-background p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow border-t-4 border-secondary text-center"
            >
              <h4 className="text-lg font-bold font-heading text-primary">{value}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
