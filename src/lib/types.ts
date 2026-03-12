export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image_url: string;
  project_url: string;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}
