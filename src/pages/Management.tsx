import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import hero3 from "@/assets/hero-3.jpg";
import { contentApi } from "@/lib/contentApi";

interface Person {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

const Management = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "staff";

  const [staff, setStaff] = useState<Person[]>([]);
  const [board, setBoard] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      contentApi.getPeople("staff"),
      contentApi.getPeople("board"),
    ])
      .then(([staffData, boardData]) => {
        if (mounted) {
          setStaff(staffData);
          setBoard(boardData);
          setLoading(false);
        }
      })
      .catch(() => {
        if (mounted) {
          setStaff([]);
          setBoard([]);
          setLoading(false);
        }
      });
    return () => { mounted = false; };
  }, []);

  const people = activeTab === "staff" ? staff : board;
  const label = activeTab === "staff" ? "Staff" : "Board of Management";

  // Skeleton card component
  const SkeletonCard = () => (
    <div className="bg-section-bg rounded-lg overflow-hidden border border-border animate-pulse">
      <div className="aspect-square bg-muted" />
      <div className="p-5 space-y-3 text-center">
        <div className="h-6 bg-muted rounded w-1/2 mx-auto" />
        <div className="h-4 bg-muted rounded w-3/4 mx-auto" />
        <div className="h-4 bg-muted rounded w-full" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="relative h-[50vh] min-h-[300px]">
        <img src={hero3} alt="Management" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/60" />
        <div className="relative z-10 flex items-end h-full pb-12">
          <div className="container">
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary-foreground">Management</h1>
            <p className="mt-2 text-primary-foreground/70 text-lg">Our team of experienced professionals</p>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => setSearchParams({ tab: "staff" })}
              className={`px-8 py-3 rounded-full font-semibold text-sm transition-colors ${
                activeTab === "staff"
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-section-bg text-foreground hover:bg-muted"
              }`}
            >
              Staff
            </button>
            <button
              onClick={() => setSearchParams({ tab: "board" })}
              className={`px-8 py-3 rounded-full font-semibold text-sm transition-colors ${
                activeTab === "board"
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-section-bg text-foreground hover:bg-muted"
              }`}
            >
              Board of Management
            </button>
          </div>

          <h2 className="section-heading text-center">Our <span className="text-secondary">{label}</span></h2>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-12">
              {[...Array(8)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : people.length === 0 ? (
            <p className="text-center text-muted-foreground mt-8">Information coming soon. Check back later!</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-12">
              {people.map((person) => (
                <Link to={`/management/${person.id}?type=${activeTab}`} key={person.id} className="bg-section-bg rounded-lg overflow-hidden border border-border text-center hover:shadow-lg transition-shadow group block">
                  {person.imageUrl ? (
                    <div className="aspect-square overflow-hidden">
                      <img src={person.imageUrl} alt={person.name} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                  ) : (
                    <div className="aspect-square bg-muted flex items-center justify-center">
                      <span className="text-4xl font-bold text-muted-foreground/30">{person.name.charAt(0)}</span>
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="font-bold font-heading text-primary group-hover:text-secondary transition-colors">{person.name}</h3>
                    <p className="text-secondary text-sm font-medium">{person.role}</p>
                    {person.bio && <p className="mt-2 text-muted-foreground text-xs leading-relaxed line-clamp-3">{person.bio}</p>}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Management;
