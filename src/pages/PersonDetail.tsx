import { useEffect, useState } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { contentApi } from "@/lib/contentApi";

interface Person {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  email?: string;
  phone?: string;
  qualifications?: string;
  experience?: string;
}

const PersonDetail = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type") || "staff";
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const personType = type === "board" ? "board" : "staff";
    contentApi.getPeople(personType)
      .then((data) => {
        setPeople(data);
        setLoading(false);
      })
      .catch(() => {
        setPeople([]);
        setLoading(false);
      });
  }, [type]);

  const person = people.find((p) => p.id === id);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse space-y-6 max-w-4xl mx-auto px-4">
          <div className="h-8 bg-muted rounded w-1/4" />
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-72 shrink-0 aspect-square rounded-xl bg-muted" />
            <div className="flex-1 space-y-4">
              <div className="h-10 bg-muted rounded w-1/2" />
              <div className="h-6 bg-muted rounded w-1/4" />
              <div className="h-4 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-full" />
              <div className="h-4 bg-muted rounded w-1/2" />
              <div className="h-4 bg-muted rounded w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!person) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container py-32 text-center">
          <h1 className="text-3xl font-bold font-heading text-primary">Person Not Found</h1>
          <Link to="/management" className="inline-flex items-center gap-2 mt-6 text-secondary hover:underline">
            <ArrowLeft className="w-4 h-4" /> Back to Management
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="py-16 bg-background mt-20">
        <div className="container max-w-4xl">
          <Link to={`/management?tab=${type}`} className="inline-flex items-center gap-2 text-muted-foreground hover:text-secondary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to {type === "board" ? "Board of Management" : "Staff"}
          </Link>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Photo */}
            {person.imageUrl ? (
              <div className="w-full md:w-72 shrink-0 aspect-square rounded-xl overflow-hidden">
                <img src={person.imageUrl} alt={person.name} className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="w-full md:w-72 shrink-0 aspect-square rounded-xl bg-muted flex items-center justify-center">
                <span className="text-6xl font-bold text-muted-foreground/30">{person.name.charAt(0)}</span>
              </div>
            )}

            {/* Info */}
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold font-heading text-primary">{person.name}</h1>
              <p className="text-secondary font-semibold text-lg mt-1">{person.role}</p>

              {(person.email || person.phone) && (
                <div className="flex flex-wrap gap-4 mt-4">
                  {person.email && <span className="text-sm text-muted-foreground">{person.email}</span>}
                  {person.phone && <span className="text-sm text-muted-foreground">{person.phone}</span>}
                </div>
              )}

              {person.qualifications && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">Qualifications</h3>
                  <p className="text-muted-foreground mt-2 whitespace-pre-line">{person.qualifications}</p>
                </div>
              )}

              {person.bio && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">Biography</h3>
                  <p className="text-muted-foreground mt-2 leading-relaxed whitespace-pre-line">{person.bio}</p>
                </div>
              )}

              {person.experience && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">Experience</h3>
                  <p className="text-muted-foreground mt-2 leading-relaxed whitespace-pre-line">{person.experience}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PersonDetail;
