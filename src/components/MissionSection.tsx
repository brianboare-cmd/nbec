import missionBg from "@/assets/mission-bg.jpg";

const MissionSection = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      <img src={missionBg} alt="Engineering team at work" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-navy-dark/80" />
      
      <div className="relative z-10 container text-center">
        <h2 className="section-heading-light">
          Our <span className="text-secondary">Mission</span>
        </h2>
        <p className="mt-6 text-primary-foreground/70 max-w-2xl mx-auto leading-relaxed">
          To provide rapid solutions technically and administratively to support our clients and society make distinctive, lasting, and substantial improvements in their life.
        </p>
      </div>
    </section>
  );
};

export default MissionSection;
