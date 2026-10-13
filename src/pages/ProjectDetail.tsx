import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, X, ChevronLeft, ChevronRight, MapPin, CalendarDays, Clock3, UserRound, Images } from "lucide-react";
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
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const [zoomedImage, setZoomedImage] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    contentApi.getProjects().then(setProjects).catch(() => setProjects([]));
  }, []);

  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    if (activeImage === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setActiveImage(null); setZoomedImage(false); }
      if (event.key === "ArrowRight") { setZoomedImage(false); setActiveImage((current) => current === null ? null : (current + 1) % galleryImages.length); }
      if (event.key === "ArrowLeft") { setZoomedImage(false); setActiveImage((current) => current === null ? null : (current - 1 + galleryImages.length) % galleryImages.length); }
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage]);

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

  const galleryImages = [project.imageUrl, ...(project.gallery || [])].filter((url, index, all): url is string => Boolean(url) && all.indexOf(url) === index);
  const metaItems = [
    project.client ? { label: "Client", value: project.client, Icon: UserRound } : null,
    project.location ? { label: "Location", value: project.location, Icon: MapPin } : null,
    project.duration ? { label: "Duration", value: project.duration, Icon: Clock3 } : null,
  ].filter((item): item is { label: string; value: string; Icon: typeof UserRound } => Boolean(item));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative isolate flex min-h-[340px] items-end overflow-hidden sm:min-h-[400px] lg:min-h-[470px]">
        {project.imageUrl ? (
          <img src={project.imageUrl} alt={project.title} className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        ) : (
          <div className="absolute inset-0 -z-20 bg-primary" />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-dark/95 via-navy-dark/55 to-navy-dark/20" />
        <div className="container w-full pb-8 pt-12 sm:pb-12 lg:pb-14">
          <Link to="/portfolio" className="mb-5 inline-flex items-center gap-2 rounded-full bg-black/25 px-3 py-2 text-sm text-white/90 backdrop-blur-sm transition hover:bg-black/40 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to Portfolio
          </Link>
          <div className="max-w-4xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">{project.category}</span>
              {project.year && <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"><CalendarDays className="h-3.5 w-3.5" />{project.year}</span>}
            </div>
            <h1 className="max-w-4xl break-words text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">{project.title}</h1>
            {project.location && <p className="mt-4 flex items-center gap-2 text-sm text-white/85 sm:text-base"><MapPin className="h-4 w-4 shrink-0" />{project.location}</p>}
          </div>
        </div>
      </section>

      <main className="container max-w-7xl py-8 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
          <div className="min-w-0">
            <section aria-labelledby="about-project">
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">Project overview</p>
                <h2 id="about-project" className="mt-2 text-2xl font-bold font-heading text-primary sm:text-3xl">About This Project</h2>
              </div>
              <div className="whitespace-pre-line break-words text-[15px] leading-7 text-muted-foreground sm:text-base sm:leading-8">{project.description}</div>
              {project.details && (
                <div className="mt-8 border-t border-border pt-7">
                  <h3 className="mb-3 text-xl font-bold font-heading text-primary">Project Details</h3>
                  <p className="whitespace-pre-line break-words text-[15px] leading-7 text-muted-foreground sm:text-base sm:leading-8">{project.details}</p>
                </div>
              )}
            </section>
          </div>

          {metaItems.length > 0 && (
            <aside className="h-fit rounded-2xl border border-border bg-section-bg p-5 sm:p-6 lg:sticky lg:top-24">
              <h2 className="mb-5 text-lg font-bold font-heading text-primary">Project Information</h2>
              <div className="space-y-5">
                {metaItems.map(({ label, value, Icon }) => (
                  <div key={label} className="flex gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-secondary"><Icon className="h-4 w-4" /></span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
                      <p className="mt-1 break-words font-semibold text-primary">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground transition hover:opacity-90">Enquire About a Project</Link>
            </aside>
          )}
        </div>

        {galleryImages.length > 0 && (
          <section className="mt-12 border-t border-border pt-8 sm:mt-16 sm:pt-10" aria-labelledby="project-gallery">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">Photos & progress</p>
                <h2 id="project-gallery" className="mt-2 text-2xl font-bold font-heading text-primary sm:text-3xl">Project Gallery</h2>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground"><Images className="h-4 w-4" />{galleryImages.length} photos</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
              {galleryImages.map((url, i) => (
                <button key={url + i} type="button" onClick={() => { setActiveImage(i); setZoomedImage(false); }} aria-label={`View project photo ${i + 1}`} className={`group relative overflow-hidden rounded-xl bg-muted text-left focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 ${i === 0 ? "col-span-2 aspect-[16/9] lg:col-span-2 lg:row-span-2 lg:aspect-auto" : "aspect-[4/3]"}`}>
                  <img src={url} alt={`${project.title} — photo ${i + 1}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/15" />
                </button>
              ))}
            </div>
          </section>
        )}
      </main>

      {activeImage !== null && galleryImages[activeImage] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project photo viewer"
          className="fixed inset-0 z-[100] flex flex-col bg-black/95 text-white"
          onClick={() => { setActiveImage(null); setZoomedImage(false); }}
          onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
          onTouchEnd={(e) => {
            if (touchStartX === null || zoomedImage || galleryImages.length < 2) return;
            const delta = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(delta) > 45) {
              setActiveImage((activeImage + (delta < 0 ? 1 : -1) + galleryImages.length) % galleryImages.length);
            }
            setTouchStartX(null);
          }}
        >
          <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
            <span className="text-sm font-medium">{activeImage + 1} / {galleryImages.length} photos</span>
            <div className="flex items-center gap-2">
              <button type="button" aria-label={zoomedImage ? "Zoom out" : "Zoom image"} className="rounded-full bg-white/10 px-3 py-2 text-sm hover:bg-white/20" onClick={(e) => { e.stopPropagation(); setZoomedImage((value) => !value); }}>{zoomedImage ? "− Zoom out" : "+ Zoom"}</button>
              <button type="button" aria-label="Close gallery" className="rounded-full bg-white/10 p-2 hover:bg-white/20" onClick={(e) => { e.stopPropagation(); setActiveImage(null); setZoomedImage(false); }}><X className="h-5 w-5" /></button>
            </div>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto px-3 py-4 sm:px-16">
            {galleryImages.length > 1 && <button type="button" aria-label="Previous photo" className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 hover:bg-white/20 sm:left-5" onClick={(e) => { e.stopPropagation(); setZoomedImage(false); setActiveImage((activeImage - 1 + galleryImages.length) % galleryImages.length); }}><ChevronLeft className="h-7 w-7" /></button>}
            <img
              src={galleryImages[activeImage]}
              alt={`${project.title} — photo ${activeImage + 1}`}
              className={`max-h-full max-w-full rounded-lg object-contain transition-transform duration-200 ${zoomedImage ? "scale-150 cursor-zoom-out" : "cursor-zoom-in"}`}
              onClick={(e) => { e.stopPropagation(); setZoomedImage((value) => !value); }}
              draggable={false}
            />
            {galleryImages.length > 1 && <button type="button" aria-label="Next photo" className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 hover:bg-white/20 sm:right-5" onClick={(e) => { e.stopPropagation(); setZoomedImage(false); setActiveImage((activeImage + 1) % galleryImages.length); }}><ChevronRight className="h-7 w-7" /></button>}
          </div>
          {galleryImages.length > 1 && (
            <div className="flex shrink-0 gap-2 overflow-x-auto border-t border-white/10 px-4 py-3 sm:justify-center">
              {galleryImages.map((url, i) => (
                <button key={url + i} type="button" aria-label={`Show photo ${i + 1}`} onClick={(e) => { e.stopPropagation(); setActiveImage(i); setZoomedImage(false); }} className={`h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition sm:h-16 sm:w-24 ${i === activeImage ? "border-white opacity-100" : "border-transparent opacity-55 hover:opacity-100"}`}>
                  <img src={url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
          <p className="shrink-0 pb-3 text-center text-xs text-white/60">Swipe to browse · Tap image to zoom · Use ← → keys on desktop</p>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ProjectDetail;
