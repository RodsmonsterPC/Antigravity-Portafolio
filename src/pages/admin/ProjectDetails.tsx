import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle2, 
  Circle, 
  MoreHorizontal,
  FileText,
  MessageSquare,
  Paperclip,
  Code,
  LayoutDashboard, 
  FolderKanban
} from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data based on ID
  const project = {
    id: id,
    name: 'E-commerce Redesign',
    description: 'Rediseño completo de la plataforma de comercio electrónico principal, incluyendo migración a Next.js y Tailwind CSS para mejorar el rendimiento y la experiencia de usuario.',
    status: 'In Progress',
    progress: 65,
    startDate: '12 Sep 2026',
    dueDate: '24 Oct 2026',
    budget: '$12,500',
    spent: '$8,200',
    team: [
      { name: 'Rodolfo P.', role: 'Lead Dev', initial: 'RP', color: 'bg-primary' },
      { name: 'Ana S.', role: 'UI/UX', initial: 'AS', color: 'bg-purple-500' },
      { name: 'Carlos M.', role: 'Backend', initial: 'CM', color: 'bg-emerald-500' },
    ],
    tasks: [
      { id: 1, title: 'Diseño de la página de inicio', status: 'completed', date: '15 Sep' },
      { id: 2, title: 'Implementación del carrito de compras', status: 'completed', date: '22 Sep' },
      { id: 3, title: 'Integración de pasarela de pagos', status: 'in-progress', date: '05 Oct' },
      { id: 4, title: 'Optimización SEO', status: 'pending', date: '12 Oct' },
      { id: 5, title: 'Pruebas E2E', status: 'pending', date: '20 Oct' },
    ]
  };

  return (
    <div className="flex h-screen bg-background-dark text-slate-100 font-display overflow-hidden">
      {/* Sidebar (Simplified for this view) */}
      <aside className="w-20 border-r border-slate-800 bg-slate-900/50 flex flex-col items-center py-6 hidden md:flex">
        <div className="text-primary mb-8">
          <Code size={28} />
        </div>
        <div className="flex flex-col gap-6">
          <Link to="/admin/dashboard" className="p-3 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
            <LayoutDashboard size={24} />
          </Link>
          <Link to="/admin/dashboard" className="p-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
            <FolderKanban size={24} />
          </Link>
          <Link to="/admin/dashboard" className="p-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
            <Users size={24} />
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/admin/dashboard')}
              className="p-2 -ml-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="h-6 w-px bg-slate-800"></div>
            <span className="text-sm font-medium text-slate-400">Proyectos / <span className="text-white">{project.name}</span></span>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-sm font-bold bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
              Editar
            </button>
            <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>
        </header>

        {/* Project Content */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="max-w-5xl mx-auto">
            {/* Project Header Info */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-500 uppercase tracking-wider">
                    {project.status}
                  </span>
                </div>
                <p className="text-slate-400 leading-relaxed max-w-3xl">
                  {project.description}
                </p>
              </div>
              
              <div className="flex flex-col gap-4 min-w-[200px] bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Progreso</span>
                  <span className="text-sm font-bold text-primary">{project.progress}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: `${project.progress}%` }}></div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl flex items-center gap-4">
                <div className="p-3 bg-slate-800 rounded-lg text-slate-400">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Inicio</p>
                  <p className="text-sm font-bold mt-0.5">{project.startDate}</p>
                </div>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl flex items-center gap-4">
                <div className="p-3 bg-slate-800 rounded-lg text-slate-400">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Entrega</p>
                  <p className="text-sm font-bold mt-0.5">{project.dueDate}</p>
                </div>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl flex items-center gap-4">
                <div className="p-3 bg-slate-800 rounded-lg text-slate-400">
                  <FileText size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Presupuesto</p>
                  <p className="text-sm font-bold mt-0.5">{project.budget}</p>
                </div>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl flex items-center gap-4">
                <div className="p-3 bg-slate-800 rounded-lg text-slate-400">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Equipo</p>
                  <div className="flex -space-x-2 mt-1">
                    {project.team.map((member, i) => (
                      <div key={i} className={`w-6 h-6 rounded-full border-2 border-slate-900 ${member.color} flex items-center justify-center text-[10px] font-bold`} title={member.name}>
                        {member.initial}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Tasks */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center">
                    <h2 className="text-lg font-bold">Tareas del Proyecto</h2>
                    <button className="text-sm text-primary font-bold hover:underline">Añadir Tarea</button>
                  </div>
                  <div className="divide-y divide-slate-800">
                    {project.tasks.map((task) => (
                      <div key={task.id} className="p-4 flex items-start gap-4 hover:bg-slate-800/20 transition-colors group">
                        <button className={`mt-0.5 flex-shrink-0 ${task.status === 'completed' ? 'text-emerald-500' : 'text-slate-500 hover:text-primary'}`}>
                          {task.status === 'completed' ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                        </button>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${task.status === 'completed' ? 'text-slate-400 line-through' : 'text-slate-200'}`}>
                            {task.title}
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                            <span className="flex items-center gap-1"><Calendar size={12} /> {task.date}</span>
                            <span className="flex items-center gap-1"><MessageSquare size={12} /> 2</span>
                            <span className="flex items-center gap-1"><Paperclip size={12} /> 1</span>
                          </div>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1.5 text-slate-400 hover:text-white rounded">
                            <MoreHorizontal size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Activity & Details */}
              <div className="space-y-6">
                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Detalles del Equipo</h3>
                  <div className="space-y-4">
                    {project.team.map((member, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full ${member.color} flex items-center justify-center font-bold text-sm`}>
                          {member.initial}
                        </div>
                        <div>
                          <p className="text-sm font-bold">{member.name}</p>
                          <p className="text-xs text-slate-400">{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Actividad Reciente</h3>
                  <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-800 before:to-transparent">
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-slate-900 bg-primary text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                      <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-3 rounded-lg bg-slate-800/50 border border-slate-800">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-sm text-slate-200">Tarea Completada</span>
                          <span className="text-xs text-slate-500">Hace 2h</span>
                        </div>
                        <p className="text-xs text-slate-400">Ana S. completó "Diseño de inicio"</p>
                      </div>
                    </div>
                    
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-slate-900 bg-slate-700 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                      <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-3 rounded-lg bg-slate-800/50 border border-slate-800">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-sm text-slate-200">Comentario</span>
                          <span className="text-xs text-slate-500">Ayer</span>
                        </div>
                        <p className="text-xs text-slate-400">Carlos M. añadió un comentario</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
