import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import hero2 from "@/assets/hero-2.jpg";
import serviceEng from "@/assets/service-engineering.jpg";

const services = [
  "Architectural/Structural Engineering",
  "Real Estate Development",
  "Civil, Electrical/Mechanical Engineering",
  "Building Construction",
  "Soil Engineering, Quantity/Land Surveying",
  "Logistics/Transport",
  "Environmental/Risk Management",
  "Oil/Gas, Mining",
  "Urban Planning/Development",
  "Import of Cars/Heavy Duty Machines",
  "General Goods/Services",
  "Sales/Hiring of Cars, Trucks/Heavy Equipment",
  "Manpower Training/Development Consult.",
];

const values = [
  { name: "Creative", description: "Bringing fresh ideas and unique approaches to every project we undertake." },
  { name: "Innovative", description: "Embracing new technologies and methods to deliver cutting-edge solutions." },
  { name: "Ownership", description: "Taking full responsibility for our work and delivering on our commitments." },
  { name: "Collaboration", description: "Working together with clients and partners to achieve shared goals." },
  { name: "Quality", description: "Maintaining the highest standards in every aspect of our services." },
  { name: "Efficiency", description: "Optimizing resources and processes to deliver results on time and within budget." },
  { name: "Integrity", description: "Upholding honesty, transparency, and ethical practices in all our dealings." },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="relative h-[50vh] min-h-[300px]">
        <img src={hero2} alt="About NBEC" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/60" />
        <div className="relative z-10 flex items-end h-full pb-12">
          <div className="container">
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary-foreground">About Us</h1>
            <p className="mt-2 text-primary-foreground/70 text-lg">Leading Engineering Excellence Since 2011</p>
            <p className="mt-1 text-primary-foreground/70 text-lg">Proudly creating places to work, live, connect and enjoy</p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="section-heading">Who We <span className="text-secondary">Are</span></h2>
          <div className="mt-8 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              NBEC Company Limited is an Engineering & Management Consulting firm, borne out of the previous identity Nakwalex Building Engineering & Construction which was established in 2011 in Accra, Ghana. Founded by an empire of Architects, Engineers, Entrepreneurs, Consultants and Technical specialists, we aim to offer professional, technical and administrative support services to both public and private sector clients to expectation.
            </p>
            <p>Our main domain of services is grouped in four (4) business units:</p>
            <div className="grid sm:grid-cols-2 gap-3 my-4">
              {["Engineering / Construction", "Real Estate Development", "Logistics / Transport", "Manpower Consulting"].map((unit, i) => (
                <div key={unit} className="flex items-center gap-3 p-4 bg-section-bg rounded-lg border-l-4 border-secondary">
                  <span className="text-secondary font-bold text-sm">{i + 1}.</span>
                  <span className="text-foreground font-medium text-sm">{unit}</span>
                </div>
              ))}
            </div>
            <p>
              These services include planning, designing and execution of all types of engineering and administrative works as well as providing independent consultation and expertise in each related field of work. Through offering these services, NBEC has direct influence virtually on every aspect of our economy, social and environmental life quality. NBEC has become a new life companion to many lives and organizations for development as we work towards client goals and objectives with honesty, efficiency and integrity.
            </p>
            <p>
              Currently NBEC is a leading consultants firm in Ghana/West Africa with the latest technology, experience and expertise.
            </p>
            <p className="text-sm bg-secondary/10 border-l-4 border-secondary p-4 rounded-r-lg text-foreground font-medium">
              NBEC is a Ghana-based firm, Reg. No. (CS230882013). Head Office in Ghana/Accra — ACP Estate Junction (Star Oil Filling Station) off Pokuas – Kwabenya RD, P. O. Box 16029, K.I.A Accra/Ghana.
            </p>
            <p>
              NBEC has 20 employees, with 3 Subsidiaries and 3 International Partners, and $100,000.00 annual turnover. The company was founded by over 14 years' experienced dynamic engineers and consultants: <span className="text-secondary font-semibold">Nanakwagyir Aggrey Joseph (Structural Engineer)</span>, <span className="text-secondary font-semibold">Alex Amoah Junior (Architect)</span> and <span className="text-secondary font-semibold">Eric Dzimado (Mechanical Engineer)</span> — visionaries who identified the need for professional services in engineering and consultation for life's and the nation's development.
            </p>
            <p>
              NBEC has managed and delivered safely several projects and services, developing a reputation for its project management capabilities. We comprise widely experienced and qualified professionals providing excellent services to clients. NBEC operates with its skills approach, clear thinking and clarified service management abilities while focusing on client values and objectives.
            </p>
            <p className="font-semibold text-foreground">
              Y + M = 1 GOAL — Your ideas + My professional expertise = 1 Goal
            </p>
            <p>
              We believe in idea sharing — if two join hands together, surely they achieve one common goal. Client's achievements are our growth and in them we build our reputation and long-term friendship. NBEC exists with strong ethics and core values, focused on client goals and objectives.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-heading">What We <span className="text-secondary">Do</span></h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                NBEC serve clients at every level of their organization in whatever capacity we can be most useful, whether as a trusted advisor to top management or as a hands-on coaching for front line employees, for every engagement or services, we assemble a team with the most appropriate mechanism.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                No matter the challenges, we focus on delivering practical and enduring results, we equip our clients to grow and lead. We partner with clients to put recommendations into practice. Our implementation specialists work directly with clients over long period to help develop workforce skills and apply new working methods.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                We continually seek new and best ways to serve our clients, and aim to meet their future needs. We encourage and train our people to create and pilot new technologies, capabilities and methods and we invest our firm's resources in these areas to bring talent, solutions and expertise into practice.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our work with clients has always been at the top-most intersection of deep industry expertise and extensive functional capabilities. This continues today across all sectors and business areas. It is further strengthened by the new capabilities, tools, solutions, and types of ideals and commitment we are bringing into live and each practice areas.
              </p>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-lg">
              <img src={serviceEng} alt="Our team at work" loading="lazy" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Why We're the Best */}
      <section className="py-20 bg-section-bg">
        <div className="container max-w-4xl">
          <h2 className="section-heading text-center">Why We're <span className="text-secondary">The Best</span></h2>
          <div className="mt-8 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              In-depth and breadth of our firm's expertise is unmatched, we continue to add new experts, latest technology, analytics capabilities and a way for our clients to access the insights they need every-day, helping our clients to achieve great things is what drives us increasingly, this means working with them on the ground to scale change and build capabilities to ensure on-time lasting success.
            </p>
            <p>
              We strive to build a relationship of trust with every client for the long-term, all our work is for clients that we have served for over fourteen (14) years. This is the case because our clients know we put their interests ahead of the firm and in everything we do.
            </p>
            <p>
              As individuals and as a firm, we gauge our success in terms of our impact on the performance and long-term health of our clients. We believe we will be successful if our clients are successful.
            </p>
            <p>
              Solving the hardest problems requires the best people. We think that the best people will be drawn to the opportunity to work on the hardest problems. We build our firm around that belief. These two parts of our mission reinforce each other and make our firm strong and enduring.
            </p>
          </div>
        </div>
      </section>

      {/* Our Areas */}
      <section className="py-20 bg-primary">
        <div className="container max-w-4xl">
          <h2 className="section-heading-light text-center">Our Areas <span className="text-secondary">Cover</span></h2>
          <p className="mt-6 text-primary-foreground/70 leading-relaxed text-center">
            Design/Planning, Civil Engineering, Building Construction, Real Estate Development, Logistics/Transport, Operation/Maintenance, Energy, Procurement and Manpower Consulting
          </p>
        </div>
      </section>

      {/* Full Services */}
      <section className="py-20 bg-background">
        <div className="container max-w-4xl">
          <h2 className="section-heading text-center">Our Full <span className="text-secondary">Services</span></h2>
          <div className="grid sm:grid-cols-2 gap-3 mt-10">
            {services.map((service, i) => (
              <div key={service} className="flex items-center gap-3 p-4 bg-section-bg rounded-lg border-l-4 border-secondary">
                <span className="text-secondary font-bold text-sm">{i + 1}.</span>
                <span className="text-foreground font-medium text-sm">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 bg-section-bg">
        <div className="container max-w-4xl">
          <h2 className="section-heading text-center">Our <span className="text-secondary">Vision</span></h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-center">
            To build strong organization that transform life to be worthy and healthy through innovative works, ideas and services, whiles remains companion to inspire your future more than today.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-primary">
        <div className="container max-w-4xl">
          <h2 className="section-heading-light text-center">Our <span className="text-secondary">Mission</span></h2>
          <p className="mt-6 text-primary-foreground/70 leading-relaxed text-center">
            To provide rapid solutions technically and administratively to support our clients and society make distinctive, lasting, and substantial improvements in their life.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container max-w-4xl">
          <h2 className="section-heading text-center">Our <span className="text-secondary">Values</span></h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-12">
            {values.map((value) => (
              <div key={value.name} className="p-6 bg-section-bg rounded-lg border-t-4 border-secondary text-center">
                <h3 className="text-lg font-bold font-heading text-primary">{value.name}</h3>
                <p className="mt-2 text-muted-foreground text-xs leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
