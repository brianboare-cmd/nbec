import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import hero2 from "@/assets/hero-2.jpg";
import { ChevronDown, ChevronUp, MapPin, Briefcase, DollarSign } from "lucide-react";

const benefits = [
  { title: "Professional Growth", desc: "Continuous learning opportunities and career advancement in a dynamic engineering environment." },
  { title: "Competitive Benefits", desc: "Comprehensive health insurance, retirement plans, and performance bonuses." },
  { title: "Innovative Projects", desc: "Work on cutting-edge engineering projects that shape the future of infrastructure." },
  { title: "Collaborative Culture", desc: "Join a team of talented professionals dedicated to excellence and innovation." },
  { title: "Work-Life Balance", desc: "Flexible working arrangements and a supportive workplace environment." },
  { title: "Professional Development", desc: "Access to training programs, certifications, and industry conferences." },
];

const jobs = [
  { title: "Senior Structural Engineer", dept: "Structural Engineering", location: "Accra, Ghana", type: "Full-time", salary: "Competitive", desc: "We are seeking an experienced structural engineer with 8+ years of experience in building design." },
  { title: "Architectural Designer", dept: "Architectural Design", location: "Accra, Ghana", type: "Full-time", salary: "Competitive", desc: "Join our creative team as an architectural designer with expertise in modern design principles." },
  { title: "Project Manager", dept: "Project Management", location: "Accra, Ghana", type: "Full-time", salary: "Competitive", desc: "Lead engineering projects from inception to completion with strong organizational skills." },
  { title: "Civil Engineer", dept: "Civil Engineering", location: "Accra, Ghana", type: "Full-time", salary: "Competitive", desc: "Design and oversee civil engineering projects including roads, bridges, and water systems." },
  { title: "Environmental Consultant", dept: "Environmental Services", location: "Accra, Ghana", type: "Full-time", salary: "Competitive", desc: "Provide environmental impact assessments and sustainable engineering solutions." },
];

const Careers = () => {
  const [expandedJob, setExpandedJob] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="relative h-[50vh] min-h-[300px]">
        <img src={hero2} alt="Careers" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/60" />
        <div className="relative z-10 flex items-end h-full pb-12">
          <div className="container">
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary-foreground">Join Our Team</h1>
            <p className="mt-2 text-primary-foreground/70 text-lg">Build Your Career with NBEC</p>
          </div>
        </div>
      </section>

      {/* Why Join */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="section-heading text-center">Why Join <span className="text-secondary">NBEC?</span></h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {benefits.map((b) => (
              <div key={b.title} className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold font-heading text-primary">{b.title}</h3>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-20 bg-section-bg">
        <div className="container max-w-4xl">
          <h2 className="section-heading text-center">Current <span className="text-secondary">Openings</span></h2>
          <div className="mt-12 space-y-4">
            {jobs.map((job, i) => (
              <div key={job.title} className="bg-background rounded-lg border border-border overflow-hidden">
                <button
                  onClick={() => setExpandedJob(expandedJob === i ? null : i)}
                  className="w-full p-6 flex items-center justify-between text-left"
                >
                  <div>
                    <h3 className="text-lg font-bold font-heading text-primary">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" /> {job.dept}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
                      <span>{job.type}</span>
                      <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5" /> {job.salary}</span>
                    </div>
                  </div>
                  {expandedJob === i ? <ChevronUp className="w-5 h-5 text-muted-foreground shrink-0" /> : <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />}
                </button>
                {expandedJob === i && (
                  <div className="px-6 pb-6 border-t border-border pt-4">
                    <p className="text-muted-foreground text-sm">{job.desc}</p>
                    <a href="mailto:nbecompanyltd@gmail.com" className="inline-flex mt-4 bg-secondary px-6 py-2 text-secondary-foreground text-sm font-semibold rounded-full hover:bg-orange-hover transition-colors">
                      Apply Now
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container text-center">
          <h2 className="section-heading-light">Don't see the right <span className="text-secondary">role?</span></h2>
          <p className="mt-4 text-primary-foreground/70">Send your CV to us and we'll keep you in mind for future openings.</p>
          <a href="mailto:nbecompanyltd@gmail.com" className="inline-flex mt-8 bg-secondary px-8 py-3 text-secondary-foreground font-semibold rounded-full hover:bg-orange-hover transition-colors">
            Send Your CV
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Careers;
