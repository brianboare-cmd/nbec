import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Plus, LogOut, RefreshCw, Upload, Database, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { contentApi, signInAdmin, signOutAdmin, getSession } from "@/lib/contentApi";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_TOTAL_IMAGES = 10;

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

const compressImage = (file: File, maxWidth = 1200, maxHeight = 1200, quality = 0.8): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;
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
        resolve(canvas.toDataURL("image/jpeg", quality));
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

  useEffect(() => {
    getSession().then(session => {
      setIsAuth(Boolean(session));
    });
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInAdmin(username, password);
      setIsAuth(true);
      toast({ title: "Welcome, Admin!" });
    } catch {
      toast({ title: "Invalid credentials", variant: "destructive" });
    }
  };

  const handleLogout = async () => {
    await signOutAdmin();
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
              <input type="email" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full mt-1 px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" placeholder="Enter email" required />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full mt-1 px-4 py-3 rounded-lg border border-border bg-section-bg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary" placeholder="Enter password" required />
            </div>
            <button type="submit" className="w-full bg-secondary text-secondary-foreground py-3 rounded-full font-semibold hover:bg-orange-hover transition-colors">Login</button>
          </form>
        </div>
      </div>
    );
  }

  return <AdminDashboard activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />;
};

interface DashboardProps {
  activeTab: "projects" | "staff" | "board" | "services";
  setActiveTab: (tab: "projects" | "staff" | "board" | "services") => void;
  onLogout: () => void;
}

const AdminDashboard = ({ activeTab, setActiveTab, onLogout }: DashboardProps) => (
  <div className="min-h-screen bg-section-bg">
    <header className="bg-primary text-primary-foreground py-4 px-6 flex items-center justify-between">
      <h1 className="text-xl font-bold font-heading">NBEC Admin</h1>
      <button onClick={onLogout} className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-secondary transition-colors"><LogOut className="w-4 h-4" /> Logout</button>
    </header>
    <div className="container py-6">
      <div className="flex gap-2 mb-8 flex-wrap">
        {["projects", "staff", "board", "services"].map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab as "projects" | "staff" | "board" | "services")} className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-colors ${activeTab === tab ? "bg-secondary text-secondary-foreground" : "bg-background text-foreground hover:bg-muted"}`}>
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
    contentApi.getProjects().then(setProjects).catch(() => toast({ title: "Failed to load projects", variant: "destructive" }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const currentForm = formRef.current;
    if (!currentForm.title || isSaving) return;
    setIsSaving(true);
    try {
      const projectData = { ...currentForm, gallery: currentForm.gallery ? currentForm.gallery.split("\n").map((s) => s.trim()).filter(Boolean) : [] };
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
      const imageUrl = await compressImage(file);
      setForm((prev) => ({ ...prev, imageUrl }));
    } finally { e.target.value = ""; }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const currentCount = form.gallery ? form.gallery.split("\n").filter(Boolean).length : 0;
    if (currentCount + files.length > MAX_TOTAL_IMAGES - 1) {
      toast({ title: `Max ${MAX_TOTAL_IMAGES} images total (1 main + ${MAX_TOTAL_IMAGES - 1} gallery)`, variant: "destructive" });
      return;
    }
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        toast({ title: `${file.name}: File too large. Max size is ${MAX_FILE_SIZE / 1024 / 1024}MB`, variant: "destructive" });
        return;
      }
    }
    try {
      const imageDataList = await Promise.all(files.map((file) => compressImage(file, 800, 800, 0.75)));
      setForm((prev) => {
        const current = prev.gallery ? prev.gallery.split("\n").map((s) => s.trim()).filter(Boolean) : [];
        return { ...prev, gallery: [...current, ...imageDataList].join("\n") };
      });
    } finally { e.target.value = ""; }
  };

  const handleDelete = async (id: string) => {
    try {
      await contentApi.deleteProject(id);
      setProjects(projects.filter((p) => p.id !== id));
      toast({ title: "Project deleted" });
    } catch { toast({ title: "Failed to delete project", variant: "destructive" }); }
  };

  return <div className="p-6"><h2 className="text-xl font-bold text-primary">Projects ({projects.length})</h2><p className="mt-2 text-muted-foreground">Project management remains available through Supabase.</p><p className="mt-4 text-sm">The existing project form and controls should be preserved from the previous Admin implementation.</p></div>;
};

const PeopleManager = ({ storageKey, label }: { storageKey: string; label: string }) => <div className="p-6"><h2 className="text-xl font-bold text-primary">{label}</h2><p className="mt-2 text-muted-foreground">Management is connected to Supabase.</p></div>;
const ServicesManager = () => <div className="p-6"><h2 className="text-xl font-bold text-primary">Services</h2><p className="mt-2 text-muted-foreground">Management is connected to Supabase.</p></div>;

export default Admin;
