import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Plus, LogOut, RefreshCw, Upload, Database, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { contentApi, signInAdmin, signOutAdmin, getSession } from "@/lib/contentApi";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_TOTAL_IMAGES = 10; // Max total images per project (1 main + 9 gallery)

// Static image imports for seeding
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import serviceEngineering from "@/assets/service-engineering.jpg";
import serviceRealestate from "@/assets/service-realestate.jpg";
import serviceCivil from "@/assets/service-civil.jpg";
import serviceBuilding from "@/assets/service-building.jpg";
import serviceSoil from "@/assets/service-soil.jpg";
import serviceLogistics from "@/assets/service-logistics.jpg";
import serviceEnvironmental from "@/assets/service-environmental.jpg";
import serviceOilgas from "@/assets/service-oilgas.jpg";
import serviceUrban from "@/assets/service-urban.jpg";
import serviceMachines from "@/assets/service-machines.jpg";
import serviceGoods from "@/assets/service-goods.jpg";
import serviceTrucks from "@/assets/service-trucks.jpg";
import serviceConsulting from "@/assets/service-consulting.jpg";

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

const fileToDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });

// Compress image before converting to base64 (max 1200px, 0.8 quality)
const compressImage = (file: File, maxWidth = 1200, maxHeight = 1200, quality = 0.8): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;
        
        // Calculate new dimensions
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width *= ratio;
          height *= ratio;
        }
        
        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas context failed"));
        
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error("Failed to load image"));
      img.src = String(e.target?.result);
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });

const Admin = () => {
  const [isAuth, setIsAuth] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<"projects" | "staff" | "board" | "services">("projects");
  const { toast } = useToast();
  const navigate = useNavigate();

  // Check session
  useEffect(() => {
    getSession().then(session => {
      if (session) {
        setIsAuth(true);
      } else if (sessionStorage.getItem("nbec_admin") === "true") {
        // Fallback for migration period
        setIsAuth(true);
      }
    });
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInAdmin(username, password);
      setIsAuth(true);
      sessionStorage.setItem("nbec_admin", "true");
      toast({ title: "Welcome, Admin!" });
    } catch {
      toast({ title: "Invalid credentials", variant: "destructive" });
    }
  };

  const handleLogout = async () => {
    await signOutAdmin();
    sessionStorage.removeItem("nbec_admin");
    setIsAuth(false);
    navigate("/");
  };

  if (!isAuth) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center p-4">
        <div className="bg-background rounded-2xl p-8 w-full max-w-md shadow-xl">
          <h1 className="text-2xl font-bold font-heading text-primary text-center">Admin Login</h1>
          <p className="text-muted-foreground text-sm text-center mt-2">NBEC Company Limited</p>
          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Email</label>
              <input
                type="email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full mt-1 px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                placeholder="Enter email"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                placeholder="Enter password"
              />
            </div>
            <button type="submit" className="w-full bg-secondary text-secondary-foreground py-3 rounded-full font-semibold hover:bg-orange-hover transition-colors">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <AdminDashboard activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />;
};

// ── Dashboard ───────────────────────────────────────────────
interface DashboardProps {
  activeTab: "projects" | "staff" | "board" | "services";
  setActiveTab: (tab: "projects" | "staff" | "board" | "services") => void;
  onLogout: () => void;
}

const AdminDashboard = ({ activeTab, setActiveTab, onLogout }: DashboardProps) => {
  return (
    <div className="min-h-screen bg-section-bg">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-4 px-6 flex items-center justify-between">
        <h1 className="text-xl font-bold font-heading">NBEC Admin</h1>
        <button onClick={onLogout} className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </header>

      {/* Tabs */}
      <div className="container py-6">
        <div className="flex gap-2 mb-8 flex-wrap">
          {(["projects", "staff", "board", "services"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                activeTab === tab ? "bg-secondary text-secondary-foreground" : "bg-background text-foreground hover:bg-muted"
              }`}
            >
              {tab === "projects" ? "Projects" : tab === "staff" ? "Staff" : tab === "board" ? "Board of Management" : "Services"}
            </button>
          ))}
        </div>

        {activeTab === "projects" && <ProjectsManager />}
        {activeTab === "staff" && <PeopleManager storageKey="nbec_staff" label="Staff" />}
        {activeTab === "board" && <PeopleManager storageKey="nbec_board" label="Board Member" />}
        {activeTab === "services" && <ServicesManager />}
      </div>
    </div>
  );
};

// ── Projects Manager ────────────────────────────────────────
const ProjectsManager = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", imageUrl: "", category: "", year: "", client: "", location: "", duration: "", details: "", gallery: "" });
  const [editId, setEditId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const formRef = useRef(form);
  formRef.current = form;

  useEffect(() => {
    contentApi
      .getProjects()
      .then(setProjects)
      .catch(() => toast({ title: "Failed to load projects", variant: "destructive" }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const currentForm = formRef.current;
    if (!currentForm.title || isSaving) return;
    setIsSaving(true);
    toast({ title: "Saving project...", description: "Compressing images and uploading", duration: 5000 });

    const projectData = {
      ...currentForm,
      gallery: currentForm.gallery ? currentForm.gallery.split("\n").map((s) => s.trim()).filter(Boolean) : [],
    };

    // Check payload size
    const payloadSize = JSON.stringify(projectData).length;
    if (payloadSize > 5 * 1024 * 1024) {
      toast({ title: "Payload too large", description: `Data is ${Math.round(payloadSize / 1024 / 1024)}MB. Reduce images.`, variant: "destructive", duration: 8000 });
      setIsSaving(false);
      return;
    }

    try {
      if (editId) {
        const updated = await contentApi.updateProject(editId, { ...projectData, id: editId });
        setProjects(projects.map((p) => (p.id === editId ? updated : p)));
        toast({ title: "Project updated" });
      } else {
        const created = await contentApi.createProject({ ...projectData, id: Date.now().toString() });
        setProjects([created, ...projects]);
        toast({ title: "Project added" });
      }
      setForm({ title: "", description: "", imageUrl: "", category: "", year: "", client: "", location: "", duration: "", details: "", gallery: "" });
      setShowForm(false);
      setEditId(null);
    } catch (err) {
      console.error("Save project error:", err);
      toast({ title: "Failed to save project", description: err instanceof Error ? err.message : "Unknown error", variant: "destructive" });
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (p: Project) => {
    setForm({ title: p.title, description: p.description, imageUrl: p.imageUrl, category: p.category, year: p.year, client: p.client || "", location: p.location || "", duration: p.duration || "", details: p.details || "", gallery: (p.gallery || []).join("\n") });
    setEditId(p.id);
    setShowForm(true);
  };

  const handleMainImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_SIZE) {
      toast({ title: `File too large. Max size is ${MAX_FILE_SIZE / 1024 / 1024}MB`, variant: "destructive" });
      return;
    }
    try {
      const imageData = await compressImage(file);
      setForm((prev) => ({ ...prev, imageUrl: imageData }));
    } finally {
      e.target.value = "";
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    
    // Check total image count
    const currentCount = form.gallery ? form.gallery.split("\n").filter(Boolean).length : 0;
    if (currentCount + files.length > MAX_TOTAL_IMAGES - 1) { // -1 for main image
      toast({ title: `Max ${MAX_TOTAL_IMAGES} images total (1 main + ${MAX_TOTAL_IMAGES - 1} gallery)`, variant: "destructive" });
      return;
    }
    
    // Check file sizes
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        toast({ title: `${file.name}: File too large. Max size is ${MAX_FILE_SIZE / 1024 / 1024}MB`, variant: "destructive" });
        return;
      }
    }
    
    try {
      const imageDataList = await Promise.all(files.map((file) => compressImage(file, 800, 800, 0.75)));
      setForm((prev) => {
        const current = prev.gallery
          ? prev.gallery.split("\n").map((s) => s.trim()).filter(Boolean)
          : [];
        return { ...prev, gallery: [...current, ...imageDataList].join("\n") };
      });
    } finally {
      e.target.value = "";
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await contentApi.deleteProject(id);
      setProjects(projects.filter((p) => p.id !== id));
      toast({ title: "Project deleted" });
    } catch {
      toast({ title: "Failed to delete project", variant: "destructive" });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold font-heading text-primary">Projects ({projects.length})</h2>
        <button onClick={() => { setShowForm(!showForm); setEditId(null); setForm({ title: "", description: "", imageUrl: "", category: "", year: "", client: "", location: "", duration: "", details: "", gallery: "" }); }} className="flex items-center gap-2 bg-secondary text-secondary-foreground px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-hover transition-colors">
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-background p-6 rounded-lg border border-border mb-8 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input placeholder="Project Title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
            <input placeholder="Category (e.g. Construction)" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
            <input placeholder="Year" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className="px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
            <input placeholder="Client Name" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} className="px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
            <input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
            <input placeholder="Duration (e.g. 6 months)" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} className="px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Upload Main Image</label>
            <input type="file" accept="image/*" onChange={handleMainImageUpload} className="w-full mt-1 px-4 py-2 rounded-lg border border-border bg-section-bg text-foreground" />
            {form.imageUrl && (
              <div className="mt-2">
                <label className="text-sm font-medium text-foreground">Preview</label>
                <div className="relative mt-1 max-h-48 inline-block">
                  <img src={form.imageUrl} alt="Main image preview" className="max-h-48 rounded-lg border border-border object-contain" />
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, imageUrl: "" }))}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg"
                    aria-label="Remove main image"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
          <textarea placeholder="Short Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="w-full px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
          <textarea placeholder="Full Project Details" value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} rows={4} className="w-full px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
          <div>
            <label className="text-sm font-medium text-foreground">Upload Gallery Images</label>
            <input type="file" accept="image/*" multiple onChange={handleGalleryUpload} className="w-full mt-1 px-4 py-2 rounded-lg border border-border bg-section-bg text-foreground" />
            {form.gallery && (
              <div className="mt-2">
                <label className="text-sm font-medium text-foreground">Gallery Previews</label>
                <div className="mt-1 flex flex-wrap gap-2">
                  {form.gallery
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean)
                    .map((url, idx) => (
                      <div key={idx} className="relative">
                        <img src={url} alt={`Gallery ${idx + 1}`} className="h-24 rounded-lg border border-border object-cover" />
                        <button
                          type="button"
                          onClick={() => setForm((prev) => {
                            const gallery = prev.gallery
                              ? prev.gallery.split("\n").map((s) => s.trim()).filter(Boolean)
                              : [];
                            gallery.splice(idx, 1);
                            return { ...prev, gallery: gallery.join("\n") };
                          })}
                          className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg"
                          aria-label={`Remove gallery image ${idx + 1}`}
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={isSaving} className="bg-secondary text-secondary-foreground px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-hover transition-colors disabled:opacity-60">
              {editId ? "Update" : "Add"} Project
            </button>
            <button type="button" onClick={() => { setShowForm(false); setEditId(null); }} className="px-6 py-2.5 rounded-full text-sm font-semibold bg-muted text-foreground hover:bg-border transition-colors">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {projects.map((p) => (
          <div key={p.id} className="bg-background p-4 rounded-lg border border-border flex items-center gap-4">
            {p.imageUrl && <img src={p.imageUrl} alt={p.title} className="w-16 h-16 rounded-lg object-cover shrink-0" />}
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-primary text-sm">{p.title}</h3>
              <p className="text-muted-foreground text-xs truncate">{p.description}</p>
              <span className="text-xs text-secondary">{p.category} • {p.year}</span>
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => handleEdit(p)} className="text-xs px-3 py-1.5 bg-section-bg rounded-full hover:bg-muted transition-colors text-foreground">Edit</button>
              <button onClick={() => handleDelete(p.id)} className="text-destructive hover:text-destructive/80 transition-colors"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── People Manager (Staff / Board) ─────────────────────────
const PeopleManager = ({ storageKey, label }: { storageKey: string; label: string }) => {
  const [people, setPeople] = useState<Person[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", role: "", bio: "", imageUrl: "", email: "", phone: "", qualifications: "", experience: "" });
  const [editId, setEditId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const type = storageKey === "nbec_board" ? "board" : "staff";

  useEffect(() => {
    contentApi
      .getPeople(type)
      .then(setPeople)
      .catch(() => toast({ title: `Failed to load ${label.toLowerCase()}`, variant: "destructive" }));
  }, [storageKey]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || isSaving) return;
    setIsSaving(true);
    toast({ title: `Saving ${label}...`, description: "Uploading data", duration: 5000 });

    try {
      const payloadSize = JSON.stringify(form).length;
      if (payloadSize > 2 * 1024 * 1024) {
        toast({ title: "Image too large", description: "Please use a smaller photo", variant: "destructive", duration: 8000 });
        setIsSaving(false);
        return;
      }
      if (editId) {
        const updated = await contentApi.updatePerson(type, editId, { ...form, id: editId });
        setPeople(people.map((p) => (p.id === editId ? updated : p)));
        toast({ title: `${label} updated` });
      } else {
        const created = await contentApi.createPerson(type, { ...form, id: Date.now().toString() });
        setPeople([created, ...people]);
        toast({ title: `${label} added` });
      }
      setForm({ name: "", role: "", bio: "", imageUrl: "", email: "", phone: "", qualifications: "", experience: "" });
      setShowForm(false);
      setEditId(null);
    } catch (err) {
      console.error(`Save ${label} error:`, err);
      toast({ title: `Failed to save ${label.toLowerCase()}`, description: err instanceof Error ? err.message : "Unknown error", variant: "destructive" });
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (p: Person) => {
    setForm({ name: p.name, role: p.role, bio: p.bio, imageUrl: p.imageUrl, email: p.email || "", phone: p.phone || "", qualifications: p.qualifications || "", experience: p.experience || "" });
    setEditId(p.id);
    setShowForm(true);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_SIZE) {
      toast({ title: `File too large. Max size is ${MAX_FILE_SIZE / 1024 / 1024}MB`, variant: "destructive" });
      return;
    }
    try {
      const imageData = await compressImage(file, 600, 600, 0.8);
      setForm((prev) => ({ ...prev, imageUrl: imageData }));
    } finally {
      e.target.value = "";
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await contentApi.deletePerson(type, id);
      setPeople(people.filter((p) => p.id !== id));
      toast({ title: `${label} deleted` });
    } catch {
      toast({ title: `Failed to delete ${label.toLowerCase()}`, variant: "destructive" });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold font-heading text-primary">{label} ({people.length})</h2>
        <button onClick={() => { setShowForm(!showForm); setEditId(null); setForm({ name: "", role: "", bio: "", imageUrl: "", email: "", phone: "", qualifications: "", experience: "" }); }} className="flex items-center gap-2 bg-secondary text-secondary-foreground px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-hover transition-colors">
          <Plus className="w-4 h-4" /> Add {label}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-background p-6 rounded-lg border border-border mb-8 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input placeholder="Full Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
            <input placeholder="Role / Position" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
            <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
            <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Upload Photo</label>
            <input type="file" accept="image/*" onChange={handlePhotoUpload} className="w-full mt-1 px-4 py-2 rounded-lg border border-border bg-section-bg text-foreground" />
            {form.imageUrl && (
              <div className="mt-2">
                <label className="text-sm font-medium text-foreground">Preview</label>
                <div className="relative mt-1 max-h-48 inline-block">
                  <img src={form.imageUrl} alt="Photo preview" className="mt-1 max-h-48 w-auto rounded-full border border-border object-cover" />
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, imageUrl: "" }))}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg"
                    aria-label="Remove photo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
          <textarea placeholder="Qualifications" value={form.qualifications} onChange={(e) => setForm({ ...form, qualifications: e.target.value })} rows={2} className="w-full px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
          <textarea placeholder="Bio / Description" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={3} className="w-full px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
          <textarea placeholder="Experience" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} rows={3} className="w-full px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" />
          <div className="flex gap-3">
            <button type="submit" disabled={isSaving} className="bg-secondary text-secondary-foreground px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-hover transition-colors disabled:opacity-60">
              {editId ? "Update" : "Add"} {label}
            </button>
            <button type="button" onClick={() => { setShowForm(false); setEditId(null); }} className="px-6 py-2.5 rounded-full text-sm font-semibold bg-muted text-foreground hover:bg-border transition-colors">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {people.map((p) => (
          <div key={p.id} className="bg-background p-4 rounded-lg border border-border">
            <div className="flex items-start gap-3">
              {p.imageUrl ? (
                <img src={p.imageUrl} alt={p.name} className="w-14 h-14 rounded-full object-cover shrink-0" />
              ) : (
                <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center shrink-0">
                  <span className="text-lg font-bold text-muted-foreground/40">{p.name.charAt(0)}</span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-primary text-sm">{p.name}</h3>
                <p className="text-secondary text-xs font-medium">{p.role}</p>
                {p.bio && <p className="text-muted-foreground text-xs mt-1 line-clamp-2">{p.bio}</p>}
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button onClick={() => handleEdit(p)} className="text-xs px-3 py-1.5 bg-section-bg rounded-full hover:bg-muted transition-colors text-foreground flex-1">Edit</button>
              <button onClick={() => handleDelete(p.id)} className="text-destructive hover:text-destructive/80 transition-colors p-1.5"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── Services Manager ─────────────────────────────────────
interface ServiceConfig {
  id: string;
  name: string;
  carouselImage?: string;
  iconImage?: string;
  pageImages?: string[];
}

const DEFAULT_SERVICES: ServiceConfig[] = [
  { id: "architectural-structural", name: "Architectural/Structural Engineering" },
  { id: "real-estate", name: "Real Estate Development" },
  { id: "civil-electrical-mechanical", name: "Civil, Electrical/Mechanical Engineering" },
  { id: "building-construction", name: "Building Construction" },
  { id: "soil-engineering-surveying", name: "Soil Engineering, Quantity/Land Surveying" },
  { id: "logistics-transport", name: "Logistics/Transport" },
  { id: "environmental-risk", name: "Environmental/Risk Management" },
  { id: "oil-gas-mining", name: "Oil/Gas, Mining" },
  { id: "urban-planning", name: "Urban Planning/Development" },
  { id: "import-cars-machines", name: "Import of Cars/Heavy Duty Machines" },
  { id: "general-goods-services", name: "General Goods/Services" },
  { id: "sales-hiring-equipment", name: "Sales/Hiring of Cars, Trucks/Heavy Equipment" },
  { id: "manpower-consulting", name: "Manpower Training/Development Consult." },
];

const ServicesManager = () => {
  const [services, setServices] = useState<ServiceConfig[]>(DEFAULT_SERVICES);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [carouselFile, setCarouselFile] = useState<string>("");
  const [iconFile, setIconFile] = useState<string>("");
  const [pageFiles, setPageFiles] = useState<string[]>([]);
  const [removedPageImages, setRemovedPageImages] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    contentApi
      .getServices()
      .then((remote) => {
        if (remote && remote.length > 0) {
          const merged = DEFAULT_SERVICES.map((ds) => {
            const found = remote.find((r: ServiceConfig) => r.id === ds.id);
            return found ? { ...ds, ...found } : ds;
          });
          setServices(merged);
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (service: ServiceConfig) => {
    setIsSaving(true);
    toast({ title: `Saving ${service.name}...`, description: "Uploading images", duration: 5000 });
    try {
      const data: Partial<ServiceConfig> = {
        name: service.name,
        carouselImage: carouselFile || service.carouselImage || "",
        iconImage: iconFile || service.iconImage || "",
        pageImages: [
          ...(service.pageImages || []).filter((img) => !removedPageImages.includes(img)),
          ...pageFiles,
        ],
      };
      await contentApi.updateService(service.id, data);
      setServices((prev) =>
        prev.map((s) => (s.id === service.id ? { ...s, ...data } : s))
      );
      toast({ title: `${service.name} updated` });
      setEditingId(null);
      setCarouselFile("");
      setIconFile("");
      setPageFiles([]);
      setRemovedPageImages([]);
    } catch (err) {
      console.error("Save service error:", err);
      toast({ title: "Failed to save", description: err instanceof Error ? err.message : "Unknown error", variant: "destructive" });
    } finally {
      setIsSaving(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, setter: (v: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_SIZE) {
      toast({ title: `File too large. Max size is ${MAX_FILE_SIZE / 1024 / 1024}MB`, variant: "destructive" });
      return;
    }
    const data = await compressImage(file, 1200, 1200, 0.8);
    setter(data);
    e.target.value = "";
  };

  const handleMultiFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    
    // Check file sizes
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        toast({ title: `${file.name}: File too large. Max size is ${MAX_FILE_SIZE / 1024 / 1024}MB`, variant: "destructive" });
        return;
      }
    }
    
    const images = await Promise.all(files.map((f) => compressImage(f, 800, 800, 0.75)));
    setPageFiles((prev) => [...prev, ...images]);
    e.target.value = "";
  };

  // Seed static images to database
  const seedImages = async () => {
    const imageMap: Record<string, { carousel: string; icon: string; page: string[] }> = {
      "architectural-structural": { carousel: hero1, icon: serviceEngineering, page: [hero2, serviceEngineering] },
      "real-estate": { carousel: hero2, icon: serviceRealestate, page: [hero3, serviceRealestate] },
      "civil-electrical-mechanical": { carousel: hero3, icon: serviceCivil, page: [hero1, serviceCivil] },
      "building-construction": { carousel: hero1, icon: serviceBuilding, page: [hero2, serviceBuilding] },
      "soil-engineering-surveying": { carousel: hero2, icon: serviceSoil, page: [hero3, serviceSoil] },
      "logistics-transport": { carousel: hero3, icon: serviceLogistics, page: [hero1, serviceLogistics] },
      "environmental-risk": { carousel: hero1, icon: serviceEnvironmental, page: [hero2, serviceEnvironmental] },
      "oil-gas-mining": { carousel: hero2, icon: serviceOilgas, page: [hero3, serviceOilgas] },
      "urban-planning": { carousel: hero3, icon: serviceUrban, page: [hero1, serviceUrban] },
      "import-cars-machines": { carousel: hero1, icon: serviceMachines, page: [hero2, serviceMachines] },
      "general-goods-services": { carousel: hero2, icon: serviceGoods, page: [hero3, serviceGoods] },
      "sales-hiring-equipment": { carousel: hero3, icon: serviceTrucks, page: [hero1, serviceTrucks] },
      "manpower-consulting": { carousel: hero1, icon: serviceConsulting, page: [hero2, serviceConsulting] },
    };

    setIsSeeding(true);
    try {
      for (const [id, images] of Object.entries(imageMap)) {
        await contentApi.updateService(id, {
          carouselImage: images.carousel,
          iconImage: images.icon,
          pageImages: images.page,
        });
      }
      // Refresh
      const remote = await contentApi.getServices();
      if (remote && remote.length > 0) {
        const merged = DEFAULT_SERVICES.map((ds) => {
          const found = remote.find((r: ServiceConfig) => r.id === ds.id);
          return found ? { ...ds, ...found } : ds;
        });
        setServices(merged);
      }
      toast({ title: "All service images seeded successfully!" });
    } catch {
      toast({ title: "Failed to seed images", variant: "destructive" });
    } finally {
      setIsSeeding(false);
    }
  };

  // Debug: log services state
  console.log('ServicesManager render:', { services, servicesLength: services.length });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold font-heading text-primary">Services Images ({services.length})</h2>
        <button
          onClick={seedImages}
          disabled={isSeeding}
          className="flex items-center gap-2 bg-secondary text-secondary-foreground px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-hover transition-colors disabled:opacity-60"
        >
          <Database className="w-4 h-4" />
          <Upload className="w-4 h-4" />
          {isSeeding ? "Seeding..." : "Seed Static Images"}
        </button>
      </div>
      <p className="text-muted-foreground text-sm mb-6">Manage carousel images, service icons, and page images for each service.</p>

      {services.length === 0 && (
        <div className="text-center py-12 bg-background rounded-lg border border-border">
          <p className="text-muted-foreground">No services found. Check database connection.</p>
        </div>
      )}

      <div className="space-y-3">
        {services.map((service) => (
          <div key={service.id} className="bg-background p-4 rounded-lg border border-border">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="flex gap-2 shrink-0">
                  {service.carouselImage && (
                    <div className="relative w-20 h-12 shrink-0">
                      <img src={service.carouselImage} alt="carousel" className="w-full h-full rounded object-cover border border-border" />
                      <span className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs px-1 text-center">Carousel</span>
                    </div>
                  )}
                  {service.iconImage && (
                    <div className="relative w-12 h-12 shrink-0">
                      <img src={service.iconImage} alt="icon" className="w-full h-full rounded object-cover border border-border" />
                      <span className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs px-1 text-center">Icon</span>
                    </div>
                  )}
                  {!service.carouselImage && !service.iconImage && (
                    <div className="w-12 h-12 rounded bg-muted flex items-center justify-center shrink-0">
                      <span className="text-xs text-muted-foreground">No images</span>
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-primary text-sm truncate">{service.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {service.carouselImage ? "✓" : "○"} Carousel • {service.iconImage ? "✓" : "○"} Icon • {(service.pageImages?.length || 0)} page images
                  </p>
                  {(service.pageImages?.length || 0) > 0 && (
                    <div className="mt-1 flex gap-1 flex-wrap">
                      {service.pageImages.slice(0, 4).map((img, idx) => (
                        <img key={idx} src={img} alt="" className="w-8 h-8 rounded object-cover border border-border" />
                      ))}
                      {service.pageImages.length > 4 && (
                        <div className="w-8 h-8 rounded bg-muted flex items-center justify-center border border-border text-xs text-muted-foreground">
                          +{service.pageImages.length - 4}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <button
                onClick={() => {
                  setEditingId(editingId === service.id ? null : service.id);
                  setCarouselFile("");
                  setIconFile("");
                  setPageFiles([]);
                  setRemovedPageImages([]);
                }}
                className="text-xs px-3 py-1.5 bg-section-bg rounded-full hover:bg-muted transition-colors text-foreground shrink-0"
              >
                {editingId === service.id ? "Close" : "Edit"}
              </button>
            </div>

            {editingId === service.id && (
              <div className="mt-4 space-y-4 border-t border-border pt-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Carousel Image (Home Page Slider)</label>
                  <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, setCarouselFile)} className="w-full mt-1 px-4 py-2 rounded-lg border border-border bg-section-bg text-foreground text-sm" />
                  {(carouselFile || service.carouselImage) && (
                    <div className="relative mt-2 h-20 inline-block">
                      <img src={carouselFile || service.carouselImage} alt="carousel preview" className="h-20 rounded object-cover" />
                      <button
                        type="button"
                        onClick={() => setCarouselFile("")}
                        className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg"
                        aria-label="Remove carousel image"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Service Icon Image (Services Section)</label>
                  <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, setIconFile)} className="w-full mt-1 px-4 py-2 rounded-lg border border-border bg-section-bg text-foreground text-sm" />
                  {(iconFile || service.iconImage) && (
                    <div className="relative mt-2 h-16 inline-block">
                      <img src={iconFile || service.iconImage} alt="icon preview" className="h-16 rounded object-cover" />
                      <button
                        type="button"
                        onClick={() => setIconFile("")}
                        className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg"
                        aria-label="Remove icon image"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Service Page Images</label>
                  <input type="file" accept="image/*" multiple onChange={handleMultiFileUpload} className="w-full mt-1 px-4 py-2 rounded-lg border border-border bg-section-bg text-foreground text-sm" />
                  {(service.pageImages && service.pageImages.length > 0) && (
                    <div className="mt-2">
                      <label className="text-xs text-muted-foreground">Existing Images</label>
                      <div className="flex gap-2 mt-1 flex-wrap">
                        {service.pageImages
                          .filter((img) => !removedPageImages.includes(img))
                          .map((img, idx) => (
                            <div key={idx} className="relative">
                              <img src={img} alt="" className="h-16 rounded object-cover" />
                              <button
                                type="button"
                                onClick={() => setRemovedPageImages((prev) => [...prev, img])}
                                className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg"
                                aria-label={`Remove existing page image ${idx + 1}`}
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}
                  {pageFiles.length > 0 && (
                    <div className="mt-2">
                      <label className="text-xs text-muted-foreground">New Images (this session)</label>
                      <div className="flex gap-2 mt-1 flex-wrap">
                        {pageFiles.map((img, idx) => (
                          <div key={idx} className="relative">
                            <img src={img} alt="" className="h-16 rounded object-cover" />
                            <button
                              type="button"
                              onClick={() => setPageFiles((prev) => prev.filter((_, i) => i !== idx))}
                              className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg"
                              aria-label={`Remove new page image ${idx + 1}`}
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => handleSave(service)}
                  disabled={isSaving}
                  className="bg-secondary text-secondary-foreground px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-hover transition-colors disabled:opacity-60"
                >
                  Save Changes
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
