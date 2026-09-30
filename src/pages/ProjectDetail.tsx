import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { contentApi } from "@/lib/contentApi";

interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  year: string;
  client?: string;
  location?: string;
  duration?: string;
  details?: string;
  gallery?: string[];
}

const ProjectDetail = () => {
  const { id } = useParams();
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    contentApi.getProjects().then(setProjects).catch(() => setProjects([]));
  }, []);

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container py-32 text-center">
          <h1 className="text-3xl font-bold font-heading text-primary">Project Not Found</h1>
          <Link to="/portfolio" className="inline-flex items-center gap-2 mt-6 text-secondary hover:underline">
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const galleryImages = project.gallery?.filter(Boolean) || [];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[50vh] min-h-[300px]">
        {project.imageUrl ? (
          <img src={project.imageUrl} alt={project.title} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-primary" />
        )}
        <div className="absolute inset-0 bg-navy-dark/60" />
        <div className="relative z-10 flex items-end h-full pb-12">
          <div className="container">
            <Link to="/portfolio" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-secondary transition-colors mb-4">
              <ArrowLeft className="w-4 h-4" /> Back to Portfolio
            </Link>
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary-foreground">{project.title}</h1>
            <div className="flex items-center gap-3 mt-3">
              <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm font-medium">{project.category}</span>
              <span className="text-primary-foreground/60 text-sm">{project.year}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="py-16 bg-background">
        <div className="container max-w-4xl">
          {/* Meta info */}
          {(project.client || project.location || project.duration) && (
            <div className="grid sm:grid-cols-3 gap-6 mb-12 p-6 bg-section-bg rounded-lg border border-border">
              {project.client && (
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Client</p>
                  <p className="font-semibold text-primary mt-1">{project.client}</p>
                </div>
              )}
              {project.location && (
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Location</p>
                  <p className="font-semibold text-primary mt-1">{project.location}</p>
                </div>
              )}
              {project.duration && (
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Duration</p>
                  <p className="font-semibold text-primary mt-1">{project.duration}</p>
                </div>
              )}
            </div>
          )}

          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold font-heading text-primary mb-4">About This Project</h2>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{project.description}</p>
            {project.details && (
              <>
                <h3 className="text-xl font-bold font-heading text-primary mt-8 mb-4">Project Details</h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{project.details}</p>
              </>
            )}
          </div>

          {/* Gallery */}
          {galleryImages.length > 0 && (
            <div className="mt-12">
              <h3 className="text-xl font-bold font-heading text-primary mb-6">Project Gallery</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {galleryImages.map((url, i) => (
                  <div key={i} className="aspect-video rounded-lg overflow-hidden">
                    <img src={url} alt={`${project.title} - ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
