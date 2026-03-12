import React, { useState, useEffect } from 'react';
import { 
  FolderKanban,
  Users,
  LayoutDashboard, 
  LogOut, 
  Search, 
  Plus,
  TrendingUp,
  Activity,
  Code,
  Edit2,
  Trash2,
  X,
  Globe
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { Project } from '../../lib/types';
import { useAuth } from '../../contexts/AuthContext';

export default function Dashboard() {
  const navigate = useNavigate();
  const { signOut, user } = useAuth();
  
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', technologies: '', image_url: '', project_url: '', featured: false
  });
  
  // Delete State
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    const { data } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
    if (data) setProjects(data);
    setLoading(false);
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/mi-login');
  };

  const openNewModal = () => {
    setEditingProject(null);
    setFormData({ title: '', description: '', technologies: '', image_url: '', project_url: '', featured: false });
    setIsModalOpen(true);
  };

  const openEditModal = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description || '',
      technologies: project.technologies ? project.technologies.join(', ') : '',
      image_url: project.image_url || '',
      project_url: project.project_url || '',
      featured: project.featured || false
    });
    setIsModalOpen(true);
  };

  const confirmDelete = async (id: string) => {
    await supabase.from('projects').delete().match({ id });
    setProjectToDelete(null);
    fetchProjects();
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Convert comma separated string to array safely
    const techArray = formData.technologies 
      ? formData.technologies.split(',').map(t => t.trim()).filter(Boolean)
      : [];
    
    const projectData = {
      title: formData.title,
      description: formData.description,
      technologies: techArray,
      image_url: formData.image_url,
      project_url: formData.project_url,
      featured: formData.featured
    };
    
    if (editingProject) {
      await supabase.from('projects').update(projectData).match({ id: editingProject.id });
    } else {
      await supabase.from('projects').insert([projectData]);
    }
    
    setIsModalOpen(false);
    setIsSaving(false);
    fetchProjects();
  };


  return (
    <div className="flex h-screen bg-background-dark text-slate-100 font-display overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900/50 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <div className="flex items-center gap-2 text-primary">
            <Code size={24} />
            <span className="text-xl font-bold text-white tracking-tight">Admin<span className="text-primary">Panel</span></span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 px-2">Menu Principal</div>
          
          <Link to="/admin/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary font-medium">
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
        </div>

        <div className="p-4 border-t border-slate-800">
          <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-500 transition-colors font-medium">
            <LogOut size={20} />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                placeholder="Buscar proyectos, tareas..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-sm transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg">
              <Globe size={16} />
              <span className="hidden sm:inline">Volver al sitio</span>
            </Link>
            <div className="h-8 w-px bg-slate-800 mx-2"></div>
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold leading-none text-slate-200">{user?.email?.split('@')[0] || 'Admin'}</p>
                <p className="text-xs text-slate-400 mt-1">Administrador</p>
              </div>
              <div className="h-9 w-9 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center text-primary font-bold uppercase">
                {user?.email?.charAt(0) || 'A'}
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold">Resumen General</h1>
              <p className="text-slate-400 text-sm mt-1">Bienvenido de nuevo, aquí está el estado de tus proyectos.</p>
            </div>
            <button onClick={openNewModal} className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-primary/20">
              <Plus size={18} />
              Nuevo Proyecto
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { title: 'Proyectos Activos', value: '12', change: '+2', icon: FolderKanban, color: 'text-blue-500', bg: 'bg-blue-500/10' },
              { title: 'Tareas Completadas', value: '148', change: '+18%', icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
              { title: 'Horas Registradas', value: '1,240', change: '+5%', icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-500/10' },
              { title: 'Miembros', value: '24', change: '0', icon: Users, color: 'text-orange-500', bg: 'bg-orange-500/10' },
            ].map((stat, i) => (
              <div key={i} className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-800 text-slate-400'}`}>
                    {stat.change}
                  </span>
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-medium">{stat.title}</p>
                  <h3 className="text-3xl font-bold mt-1">{stat.value}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Projects Table */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between">
              <h2 className="text-lg font-bold">Proyectos Recientes</h2>
              <button className="text-sm text-primary hover:underline font-medium">Ver todos</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-800/50 text-slate-400">
                  <tr>
                    <th className="px-6 py-4 font-medium">Título del Proyecto</th>
                    <th className="px-6 py-4 font-medium">Tecnologías</th>
                    <th className="px-6 py-4 font-medium">Estado</th>
                    <th className="px-6 py-4 font-medium">Creado</th>
                    <th className="px-6 py-4 font-medium text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                        Cargando proyectos...
                      </td>
                    </tr>
                  ) : projects.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                        Aún no hay proyectos creados.
                      </td>
                    </tr>
                  ) : projects.map((project) => (
                    <tr key={project.id} className="hover:bg-slate-800/20 transition-colors">
                      <td className="px-6 py-4 font-bold text-white">
                        {project.title}
                        {project.featured && <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary uppercase">Destacado</span>}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-400">
                        {project.technologies?.slice(0, 3).join(', ')}{project.technologies && project.technologies.length > 3 ? '...' : ''}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500">
                          Publicado
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-400 text-sm">
                        {new Date(project.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        {projectToDelete === project.id ? (
                          <div className="flex items-center justify-end gap-2">
                            <span className="text-xs text-red-400 font-bold mr-2">¿Eliminar?</span>
                            <button onClick={() => confirmDelete(project.id)} className="text-xs font-bold text-white bg-red-500 hover:bg-red-600 transition-colors px-3 py-1.5 rounded">Sí</button>
                            <button onClick={() => setProjectToDelete(null)} className="text-xs font-bold text-slate-300 bg-slate-700 hover:bg-slate-600 transition-colors px-3 py-1.5 rounded">No</button>
                          </div>
                        ) : (
                          <div className="flex justify-end gap-2">
                            <button onClick={() => openEditModal(project)} className="text-slate-400 hover:text-primary p-1.5 rounded transition-colors" title="Editar">
                              <Edit2 size={18} />
                            </button>
                            <button onClick={() => setProjectToDelete(project.id)} className="text-slate-400 hover:text-red-500 p-1.5 rounded transition-colors" title="Eliminar">
                              <Trash2 size={18} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background-dark/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
              <h2 className="text-xl font-bold">{editingProject ? 'Editar Proyecto' : 'Nuevo Proyecto'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white p-1 rounded">
                <X size={24} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1">
              <form id="project-form" onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Título</label>
                  <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Descripción</label>
                  <textarea required rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Tecnologías <span className="text-slate-500 text-xs">(separadas por coma)</span></label>
                  <input type="text" value={formData.technologies} onChange={e => setFormData({...formData, technologies: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Ej: React, Node.js, TailwindCSS" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">URL de la Imagen</label>
                    <input type="url" value={formData.image_url} onChange={e => setFormData({...formData, image_url: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="https://..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">URL del Proyecto en Vivo</label>
                    <input type="url" value={formData.project_url} onChange={e => setFormData({...formData, project_url: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="https://..." />
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <input type="checkbox" id="featured" checked={formData.featured} onChange={e => setFormData({...formData, featured: e.target.checked})} className="w-4 h-4 text-primary bg-slate-800 border-slate-700 rounded cursor-pointer" />
                  <label htmlFor="featured" className="text-sm text-slate-300 font-medium cursor-pointer">Destacar proyecto (mostrar primero en el portfolio)</label>
                </div>
              </form>
            </div>
            <div className="p-6 border-t border-slate-800 flex justify-end gap-3 bg-slate-900/50">
              <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-lg font-bold text-slate-300 hover:bg-slate-800 border border-transparent hover:border-slate-700 transition-all">
                Cancelar
              </button>
              <button type="submit" form="project-form" disabled={isSaving} className="px-5 py-2.5 rounded-lg font-bold bg-primary text-white hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
                {isSaving ? 'Guardando...' : editingProject ? 'Actualizar Proyecto' : 'Crear Proyecto'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
