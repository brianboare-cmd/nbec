import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import hero2 from "@/assets/hero-2.jpg";
import certIncorporation from "@/assets/cert-incorporation.jpg";
import certCommence from "@/assets/cert-commence.jpg";
import certTax from "@/assets/cert-tax.jpg";
import { X } from "lucide-react";
import { contentApi } from "@/lib/contentApi";

const certificates = [
  { title: "Certificate of Incorporation", image: certIncorporation, description: "Incorporated under the Companies Act, 1963 (Act 179)" },
  { title: "Certificate to Commence Business", image: certCommence, description: "Entitled to commence business with effect from 15th July 2013" },
  { title: "Tax Credit Certificate", image: certTax, description: "Ghana Revenue Authority Tax Credit Certificate" },
];

interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  year: string;
}
const Portfolio = () => {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    contentApi.getProjects()
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch(() => {
        setProjects([]);
        setLoading(false);
      });
  }, []);

  // Skeleton card component
  const SkeletonCard = () => (
    <div className="bg-background rounded-lg overflow-hidden border border-border animate-pulse">
      <div className="aspect-video bg-muted" />
      <div className="p-5 space-y-3">
        <div className="h-4 bg-muted rounded w-1/3" />
        <div className="h-6 bg-muted rounded w-3/4" />
        <div className="h-4 bg-muted rounded w-1/2" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="relative h-[50vh] min-h-[300px]">
        <img src={hero2} alt="Portfolio" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/60" />
        <div className="relative z-10 flex items-end h-full pb-12">
          <div className="container">
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary-foreground">Portfolio</h1>
            <p className="mt-2 text-primary-foreground/70 text-lg">Our certifications and project showcase</p>
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="section-heading text-center">Company <span className="text-secondary">Documents</span></h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {certificates.map((cert) => (
              <div key={cert.title} className="bg-section-bg rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow">
                <div
                  className="aspect-[3/4] overflow-hidden cursor-pointer"
                  onClick={() => setLightbox(cert.image)}
                >
                  <img src={cert.image} alt={cert.title} loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="font-bold font-heading text-primary">{cert.title}</h3>
                  <p className="mt-1 text-muted-foreground text-sm">{cert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <section className="py-20 bg-section-bg">
        <div className="container">
          <h2 className="section-heading text-center">Project <span className="text-secondary">Showcase</span></h2>
          {loading ? (
            <div className="grid grid-cols-1 gap-5 mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7 sm:mt-10">
              {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <p className="text-center text-muted-foreground mt-8">Projects coming soon. Check back later!</p>
          ) : (
            <div className="grid grid-cols-1 gap-5 mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7 sm:mt-10">
              {projects.map((project) => (
                <Link to={`/portfolio/${project.id}`} key={project.id} className="group block min-w-0 overflow-hidden rounded-xl border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2">
                  {project.imageUrl && (
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                      <img src={project.imageUrl} alt={project.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs bg-secondary/20 text-secondary px-2 py-0.5 rounded-full font-medium">{project.category}</span>
                      <span className="text-xs text-muted-foreground">{project.year}</span>
                    </div>
                    <h3 className="line-clamp-2 text-base font-bold font-heading leading-snug text-primary transition-colors group-hover:text-secondary sm:text-lg">{project.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{project.description}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-secondary">View project <span aria-hidden="true">→</span></span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white">
            <X className="w-8 h-8" />
          </button>
          <img src={lightbox} alt="Certificate" className="max-w-full max-h-[90vh] object-contain rounded-lg" />
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Portfolio;
