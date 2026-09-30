import { supabase } from './supabase';

// Type definitions matching your schema
export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  year: string;
  client: string;
  location: string;
  duration: string;
  details: string;
  gallery: string[];
  created_at: string;
  updated_at: string;
}

export interface Person {
  id: string;
  person_type: 'staff' | 'board';
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  email: string;
  phone: string;
  qualifications: string;
  experience: string;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  name: string;
  carouselImage: string;
  iconImage: string;
  pageImages: string[];
  created_at: string;
  updated_at: string;
}

// Map Supabase snake_case to camelCase
const mapProject = (row: any): Project => ({
  id: row.id,
  title: row.title,
  description: row.description,
  imageUrl: row.image_url,
  category: row.category,
  year: row.year,
  client: row.client,
  location: row.location,
  duration: row.duration,
  details: row.details,
  gallery: row.gallery || [],
  created_at: row.created_at,
  updated_at: row.updated_at,
});

const mapPerson = (row: any): Person => ({
  id: row.id,
  person_type: row.person_type,
  name: row.name,
  role: row.role,
  bio: row.bio,
  imageUrl: row.image_url,
  email: row.email,
  phone: row.phone,
  qualifications: row.qualifications,
  experience: row.experience,
  created_at: row.created_at,
  updated_at: row.updated_at,
});

const mapService = (row: any): Service => ({
  id: row.id,
  name: row.name,
  carouselImage: row.carousel_image,
  iconImage: row.icon_image,
  pageImages: row.page_images || [],
  created_at: row.created_at,
  updated_at: row.updated_at,
});

// --- PUBLIC API (no auth required) ---

export async function getProjects(): Promise<Project[]> {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data.map(mapProject);
}

export async function getProject(id: string): Promise<Project | null> {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single();
  if (error) return null;
  return mapProject(data);
}

export async function getPeople(type: 'staff' | 'board'): Promise<Person[]> {
  const { data, error } = await supabase
    .from('people')
    .select('*')
    .eq('person_type', type)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data.map(mapPerson);
}

export async function getServices(): Promise<Service[]> {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .order('name', { ascending: true });
  if (error) throw error;
  return data.map(mapService);
}

// --- ADMIN API (requires authentication) ---

export async function signInAdmin(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data.session;
}

export async function signOutAdmin() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function createProject(project: Omit<Project, 'id' | 'created_at' | 'updated_at'>) {
  const { imageUrl, ...rest } = project;
  const { data, error } = await supabase
    .from('projects')
    .insert([{
      ...rest,
      image_url: imageUrl,
      gallery: project.gallery,
    }])
    .select()
    .single();
  if (error) throw error;
  return mapProject(data);
}

export async function updateProject(id: string, updates: Partial<Project>) {
  const { imageUrl, ...rest } = updates;
  const { data, error } = await supabase
    .from('projects')
    .update({
      ...rest,
      image_url: imageUrl,
    })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return mapProject(data);
}

export async function deleteProject(id: string) {
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) throw error;
}

// People (staff/board)
export async function createPerson(person: Omit<Person, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('people')
    .insert([{
      ...person,
      image_url: person.imageUrl,
    }])
    .select()
    .single();
  if (error) throw error;
  return mapPerson(data);
}

export async function updatePerson(id: string, updates: Partial<Person>) {
  const { data, error } = await supabase
    .from('people')
    .update({
      name: updates.name,
      role: updates.role,
      bio: updates.bio,
      image_url: updates.imageUrl,
      email: updates.email,
      phone: updates.phone,
      qualifications: updates.qualifications,
      experience: updates.experience,
    })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return mapPerson(data);
}

export async function deletePerson(id: string, type: 'staff' | 'board') {
  const { error } = await supabase.from('people').delete().eq('id', id).eq('person_type', type);
  if (error) throw error;
}

// Services
export async function upsertService(service: Omit<Service, 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('services')
    .upsert([{
      id: service.id,
      name: service.name,
      carousel_image: service.carouselImage,
      icon_image: service.iconImage,
      page_images: service.pageImages,
    }], { onConflict: 'id' })
    .select()
    .single();
  if (error) throw error;
  return mapService(data);
}

// --- STORAGE (images) ---

export async function uploadImage(file: File, path: string): Promise<string> {
  const { data, error } = await supabase.storage
    .from('images')
    .upload(path, file, { upsert: true });
  if (error) throw error;
  
  const { data: { publicUrl } } = supabase.storage.from('images').getPublicUrl(data.path);
  return publicUrl;
}

export async function deleteImage(path: string) {
  const { error } = await supabase.storage.from('images').remove([path]);
  if (error) throw error;
}

// --- BACKWARD COMPATIBILITY ---

// ServiceConfig alias for existing components
export type ServiceConfig = Service;

// Legacy contentApi object for backward compatibility
export const contentApi = {
  loginAdmin: (username: string, password: string) => 
    signInAdmin(username, password).then(() => ({ ok: true })),
  
  getServices: () => getServices(),
  updateService: (id: string, data: Partial<ServiceConfig>) => 
    upsertService({ id, name: '', ...data } as Service),
  
  getProjects: () => getProjects(),
  createProject: (project: Project) => 
    createProject(project as Omit<Project, 'id' | 'created_at' | 'updated_at'>),
  updateProject: (id: string, project: Project) => 
    updateProject(id, project),
  deleteProject: (id: string) => deleteProject(id),

  getPeople: (type: 'staff' | 'board') => getPeople(type),
  createPerson: (type: 'staff' | 'board', person: Person) => 
    createPerson({ ...person, person_type: type } as Omit<Person, 'id' | 'created_at' | 'updated_at'>),
  updatePerson: (type: 'staff' | 'board', id: string, person: Person) => 
    updatePerson(id, person),
  deletePerson: (type: 'staff' | 'board', id: string) => deletePerson(id, type),
};