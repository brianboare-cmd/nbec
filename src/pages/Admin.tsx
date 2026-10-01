import { useEffect, useState } from "react";
import { LogOut, Plus, Trash2, Pencil, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { contentApi, getSession, signInAdmin, signOutAdmin } from "@/lib/contentApi";

const emptyProject = { title: "", description: "", imageUrl: "", category: "", year: "", client: "", location: "", duration: "", details: "", gallery: "" };
const emptyPerson = { name: "", role: "", bio: "", imageUrl: "", email: "", phone: "", qualifications: "", experience: "" };
const emptyService = { name: "", carouselImage: "", iconImage: "", pageImages: "" };

const imageToDataUrl = (file: File): Promise<string> => new Promise((resolve, reject) => {
  if (file.size > 5 * 1024 * 1024) return reject(new Error("Image must be smaller than 5MB"));
  const reader = new FileReader();
  reader.onload = () => resolve(String(reader.result || ""));
  reader.onerror = () => reject(new Error("Could not read image"));
  reader.readAsDataURL(file);
});

const slug = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const ImageInput = ({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) => {
  const { toast } = useToast();
  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try { onChange(await imageToDataUrl(file)); }
    catch (err) { toast({ title: "Image upload failed", description: err instanceof Error ? err.message : "Invalid image", variant: "destructive" }); }
    e.target.value = "";
  };
  return <div>
    <label className="text-sm font-medium">{label}</label>
    <input type="file" accept="image/*" onChange={handleFile} className="w-full mt-1 px-3 py-2 rounded-lg border border-border bg-section-bg" />
    <input value={value} onChange={e => onChange(e.target.value)} placeholder="Or paste image URL" className="w-full mt-2 px-3 py-2 rounded-lg border border-border bg-section-bg" />
    {value && <div className="mt-2 relative inline-block"><img src={value} alt="Preview" className="h-24 w-32 rounded object-cover border" /><button type="button" onClick={() => onChange("")} className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1"><X className="w-3 h-3" /></button></div>}
  </div>;
};

const Field = ({ label, value, onChange, textarea = false }: { label: string; value: string; onChange: (v: string) => void; textarea?: boolean }) => textarea
  ? <textarea placeholder={label} value={value} onChange={e => onChange(e.target.value)} rows={3} className="w-full px-3 py-2 rounded-lg border border-border bg-section-bg" />
  : <input placeholder={label} value={value} onChange={e => onChange(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-border bg-section-bg" />;

const Admin = () => {
  const [isAuth, setIsAuth] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<"projects" | "staff" | "board" | "services">("projects");
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => { getSession().then(session => setIsAuth(Boolean(session))); }, []);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    try { await signInAdmin(email, password); setIsAuth(true); toast({ title: "Welcome, Admin" }); }
    catch (err) { toast({ title: "Login failed", description: err instanceof Error ? err.message : "Invalid credentials", variant: "destructive" }); }
  };

  const logout = async () => { await signOutAdmin(); setIsAuth(false); navigate("/"); };

  if (!isAuth) return <div className="min-h-screen bg-primary flex items-center justify-center p-4"><form onSubmit={login} className="bg-background rounded-2xl p-8 w-full max-w-md shadow-xl space-y-4"><h1 className="text-2xl font-bold text-primary text-center">NBEC Admin</h1><p className="text-sm text-muted-foreground text-center">Sign in with your Supabase admin account.</p><Field label="Email" value={email} onChange={setEmail} /><input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-border bg-section-bg" required /><button className="w-full bg-secondary text-secondary-foreground py-3 rounded-full font-semibold">Login</button></form></div>;

  return <div className="min-h-screen bg-section-bg"><header className="bg-primary text-primary-foreground px-6 py-4 flex justify-between items-center"><h1 className="text-xl font-bold">NBEC Admin</h1><button onClick={logout} className="flex gap-2 items-center"><LogOut className="w-4 h-4" /> Logout</button></header><main className="container py-6"><div className="flex gap-2 flex-wrap mb-8">{(["projects", "staff", "board", "services"] as const).map(t => <button key={t} onClick={() => setTab(t)} className={`px-5 py-2.5 rounded-full text-sm font-semibold ${tab === t ? "bg-secondary text-secondary-foreground" : "bg-background"}`}>{t === "board" ? "Board of Management" : t[0].toUpperCase() + t.slice(1)}</button>)}</div>{tab === "projects" && <Projects />}{tab === "staff" && <People type="staff" label="Staff" />}{tab === "board" && <People type="board" label="Board of Management" />}{tab === "services" && <Services />}</main></div>;
};

const Projects = () => {
  const [items, setItems] = useState<any[]>([]); const [form, setForm] = useState<any>(emptyProject); const [editing, setEditing] = useState<string | null>(null); const [open, setOpen] = useState(false); const { toast } = useToast();
  const load = () => contentApi.getProjects().then(setItems).catch(e => toast({ title: "Could not load projects", description: e.message, variant: "destructive" }));
  useEffect(() => { load(); }, []);
  const save = async (e: React.FormEvent) => { e.preventDefault(); if (!form.title.trim()) return; try { const payload = { ...form, gallery: form.gallery.split("\n").map((x: string) => x.trim()).filter(Boolean) }; if (editing) { const r = await contentApi.updateProject(editing, { ...payload, id: editing }); setItems(items.map(x => x.id === editing ? r : x)); toast({ title: "Project updated" }); } else { const r = await contentApi.createProject({ ...payload, id: crypto.randomUUID() }); setItems([r, ...items]); toast({ title: "Project added" }); } reset(); } catch (e) { toast({ title: "Could not save project", description: e instanceof Error ? e.message : "Database error", variant: "destructive" }); } };
  const reset = () => { setForm(emptyProject); setEditing(null); setOpen(false); };
  const edit = (x: any) => { setForm({ ...x, gallery: (x.gallery || []).join("\n") }); setEditing(x.id); setOpen(true); };
  const remove = async (id: string) => { if (!confirm("Delete this project?")) return; try { await contentApi.deleteProject(id); setItems(items.filter(x => x.id !== id)); toast({ title: "Project deleted" }); } catch (e) { toast({ title: "Could not delete project", description: e instanceof Error ? e.message : "Database error", variant: "destructive" }); } };
  return <Section title={`Projects (${items.length})`} addLabel="Add Project" open={open} onAdd={() => { setForm(emptyProject); setEditing(null); setOpen(!open); }}>{open && <form onSubmit={save} className="bg-background p-5 rounded-xl border mb-6 space-y-4"><div className="grid md:grid-cols-2 gap-3"><Field label="Project title *" value={form.title} onChange={v => setForm({ ...form, title: v })} /><Field label="Category" value={form.category} onChange={v => setForm({ ...form, category: v })} /><Field label="Year" value={form.year} onChange={v => setForm({ ...form, year: v })} /><Field label="Client" value={form.client} onChange={v => setForm({ ...form, client: v })} /><Field label="Location" value={form.location} onChange={v => setForm({ ...form, location: v })} /><Field label="Duration" value={form.duration} onChange={v => setForm({ ...form, duration: v })} /></div><Field label="Short description" value={form.description} onChange={v => setForm({ ...form, description: v })} textarea /><Field label="Full project details" value={form.details} onChange={v => setForm({ ...form, details: v })} textarea /><ImageInput label="Main image" value={form.imageUrl} onChange={v => setForm({ ...form, imageUrl: v })} /><Field label="Gallery image URLs (one per line)" value={form.gallery} onChange={v => setForm({ ...form, gallery: v })} textarea /><Actions editing={Boolean(editing)} label="Project" onCancel={reset} /></form>}<div className="space-y-3">{items.map(x => <Card key={x.id} title={x.title} subtitle={`${x.category || "Project"} • ${x.year || ""}`} image={x.imageUrl} onEdit={() => edit(x)} onDelete={() => remove(x.id)} />)}</div></Section>;
};

const People = ({ type, label }: { type: "staff" | "board"; label: string }) => {
  const [items, setItems] = useState<any[]>([]); const [form, setForm] = useState<any>(emptyPerson); const [editing, setEditing] = useState<string | null>(null); const [open, setOpen] = useState(false); const { toast } = useToast();
  const load = () => contentApi.getPeople(type).then(setItems).catch(e => toast({ title: `Could not load ${label}`, description: e.message, variant: "destructive" }));
  useEffect(() => { load(); }, [type]);
  const save = async (e: React.FormEvent) => { e.preventDefault(); if (!form.name.trim()) return; try { if (editing) { const r = await contentApi.updatePerson(type, editing, { ...form, id: editing }); setItems(items.map(x => x.id === editing ? r : x)); toast({ title: `${label} updated` }); } else { const r = await contentApi.createPerson(type, { ...form, id: crypto.randomUUID() }); setItems([r, ...items]); toast({ title: `${label} added` }); } reset(); } catch (e) { toast({ title: `Could not save ${label}`, description: e instanceof Error ? e.message : "Database error", variant: "destructive" }); } };
  const reset = () => { setForm(emptyPerson); setEditing(null); setOpen(false); };
  const remove = async (id: string) => { if (!confirm(`Delete this ${label.toLowerCase()}?`)) return; try { await contentApi.deletePerson(type, id); setItems(items.filter(x => x.id !== id)); toast({ title: `${label} deleted` }); } catch (e) { toast({ title: `Could not delete ${label}`, description: e instanceof Error ? e.message : "Database error", variant: "destructive" }); } };
  return <Section title={`${label} (${items.length})`} addLabel={`Add ${label}`} open={open} onAdd={() => { setForm(emptyPerson); setEditing(null); setOpen(!open); }}>{open && <form onSubmit={save} className="bg-background p-5 rounded-xl border mb-6 space-y-4"><div className="grid md:grid-cols-2 gap-3"><Field label="Full name *" value={form.name} onChange={v => setForm({ ...form, name: v })} /><Field label="Role / Position" value={form.role} onChange={v => setForm({ ...form, role: v })} /><Field label="Email" value={form.email} onChange={v => setForm({ ...form, email: v })} /><Field label="Phone" value={form.phone} onChange={v => setForm({ ...form, phone: v })} /></div><ImageInput label="Photo" value={form.imageUrl} onChange={v => setForm({ ...form, imageUrl: v })} /><Field label="Qualifications" value={form.qualifications} onChange={v => setForm({ ...form, qualifications: v })} textarea /><Field label="Bio" value={form.bio} onChange={v => setForm({ ...form, bio: v })} textarea /><Field label="Experience" value={form.experience} onChange={v => setForm({ ...form, experience: v })} textarea /><Actions editing={Boolean(editing)} label={label} onCancel={reset} /></form>}<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{items.map(x => <Card key={x.id} title={x.name} subtitle={x.role} image={x.imageUrl} onEdit={() => { setForm({ name: x.name, role: x.role, bio: x.bio || "", imageUrl: x.imageUrl || "", email: x.email || "", phone: x.phone || "", qualifications: x.qualifications || "", experience: x.experience || "" }); setEditing(x.id); setOpen(true); }} onDelete={() => remove(x.id)} />)}</div></Section>;
};

const Services = () => {
  const [items, setItems] = useState<any[]>([]); const [form, setForm] = useState<any>(emptyService); const [editing, setEditing] = useState<string | null>(null); const [open, setOpen] = useState(false); const { toast } = useToast();
  const load = () => contentApi.getServices().then(setItems).catch(e => toast({ title: "Could not load services", description: e.message, variant: "destructive" }));
  useEffect(() => { load(); }, []);
  const save = async (e: React.FormEvent) => { e.preventDefault(); if (!form.name.trim()) return; try { const id = editing || slug(form.name) || crypto.randomUUID(); const r = await contentApi.updateService(id, { id, name: form.name, carouselImage: form.carouselImage, iconImage: form.iconImage, pageImages: form.pageImages.split("\n").map((x: string) => x.trim()).filter(Boolean) } as any); setItems(editing ? items.map(x => x.id === editing ? r : x) : [r, ...items]); toast({ title: editing ? "Service updated" : "Service added" }); reset(); } catch (e) { toast({ title: "Could not save service", description: e instanceof Error ? e.message : "Database error", variant: "destructive" }); } };
  const reset = () => { setForm(emptyService); setEditing(null); setOpen(false); };
  const remove = async (id: string) => { if (!confirm("Delete this service?")) return; try { await contentApi.deleteService(id); setItems(items.filter(x => x.id !== id)); toast({ title: "Service deleted" }); } catch (e) { toast({ title: "Could not delete service", description: e instanceof Error ? e.message : "Database error", variant: "destructive" }); } };
  return <Section title={`Services (${items.length})`} addLabel="Add Service" open={open} onAdd={() => { setForm(emptyService); setEditing(null); setOpen(!open); }}>{open && <form onSubmit={save} className="bg-background p-5 rounded-xl border mb-6 space-y-4"><Field label="Service name *" value={form.name} onChange={v => setForm({ ...form, name: v })} /><ImageInput label="Carousel image" value={form.carouselImage} onChange={v => setForm({ ...form, carouselImage: v })} /><ImageInput label="Service icon image" value={form.iconImage} onChange={v => setForm({ ...form, iconImage: v })} /><Field label="Service page image URLs (one per line)" value={form.pageImages} onChange={v => setForm({ ...form, pageImages: v })} textarea /><Actions editing={Boolean(editing)} label="Service" onCancel={reset} /></form>}<div className="space-y-3">{items.map(x => <Card key={x.id} title={x.name} subtitle={`${x.pageImages?.length || 0} page images`} image={x.iconImage || x.carouselImage} onEdit={() => { setForm({ name: x.name || "", carouselImage: x.carouselImage || "", iconImage: x.iconImage || "", pageImages: (x.pageImages || []).join("\n") }); setEditing(x.id); setOpen(true); }} onDelete={() => remove(x.id)} />)}</div></Section>;
};

const Section = ({ title, addLabel, open, onAdd, children }: any) => <section><div className="flex items-center justify-between mb-5"><h2 className="text-xl font-bold text-primary">{title}</h2><button onClick={onAdd} className="flex items-center gap-2 bg-secondary text-secondary-foreground px-5 py-2.5 rounded-full font-semibold"><Plus className="w-4 h-4" />{open ? "Close" : addLabel}</button></div>{children}</section>;
const Actions = ({ editing, label, onCancel }: { editing: boolean; label: string; onCancel: () => void }) => <div className="flex gap-3"><button type="submit" className="bg-secondary text-secondary-foreground px-6 py-2.5 rounded-full font-semibold">{editing ? "Update" : "Add"} {label}</button><button type="button" onClick={onCancel} className="px-6 py-2.5 rounded-full bg-muted">Cancel</button></div>;
const Card = ({ title, subtitle, image, onEdit, onDelete }: any) => <div className="bg-background p-4 rounded-xl border flex items-center gap-4"><div className="shrink-0">{image ? <img src={image} alt={title} className="w-16 h-16 rounded-lg object-cover" /> : <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center text-xs text-muted-foreground">No image</div>}</div><div className="flex-1 min-w-0"><h3 className="font-bold text-primary truncate">{title}</h3><p className="text-sm text-muted-foreground truncate">{subtitle}</p></div><button onClick={onEdit} className="p-2 rounded-lg bg-muted"><Pencil className="w-4 h-4" /></button><button onClick={onDelete} className="p-2 text-destructive"><Trash2 className="w-4 h-4" /></button></div>;

export default Admin;