import React, { useState, useEffect } from 'react';
import { Code, Verified, Briefcase, GraduationCap, Terminal, Mail, Link as LinkIcon, MonitorSmartphone, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Project } from '../lib/types';

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({ nombre: '', email: '', mensaje: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (data) {
        setProjects(data);
      }
      setLoadingProjects(false);
    };
    fetchProjects();
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    const { error } = await supabase.from('contacts').insert([{
      name: contactForm.nombre,
      email: contactForm.email,
      message: contactForm.mensaje
    }]);

    setIsSubmitting(false);
    if (error) {
      setSubmitStatus('error');
    } else {
      setSubmitStatus('success');
      setContactForm({ nombre: '', email: '', mensaje: '' });
    }
  };

  return (
    <div className="bg-background-dark font-display text-slate-100 min-h-screen antialiased selection:bg-primary/30">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white">
                <Code size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight">RP Portfolio</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#inicio" className="text-sm font-medium hover:text-primary transition-colors">Inicio</a>
              <a href="#experiencia" className="text-sm font-medium hover:text-primary transition-colors">Experiencia</a>
              <a href="#habilidades" className="text-sm font-medium hover:text-primary transition-colors">Habilidades</a>
              <a href="#proyectos" className="text-sm font-medium hover:text-primary transition-colors">Proyectos</a>
              <a href="#sobre-mi" className="text-sm font-medium hover:text-primary transition-colors">Sobre Mí</a>
              <a href="#contacto" className="text-sm font-medium hover:text-primary transition-colors">Contacto</a>
            </nav>
            <button className="md:hidden text-white hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-primary/10 bg-background-dark p-4 flex flex-col gap-4 shadow-xl">
            <a href="#inicio" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Inicio</a>
            <a href="#experiencia" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Experiencia</a>
            <a href="#habilidades" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Habilidades</a>
            <a href="#proyectos" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Proyectos</a>
            <a href="#sobre-mi" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Sobre Mí</a>
            <a href="#contacto" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Contacto</a>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="inicio" className="relative overflow-hidden py-20 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
              <div className="flex flex-col gap-6">
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                  Disponible para proyectos
                </div>
                <h1 className="text-5xl font-black leading-tight tracking-tight lg:text-7xl">
                  Rodolfo Pérez <span className="text-primary">Cereedo</span>
                </h1>
                <p className="text-lg text-slate-400 max-w-xl">
                  Senior Web Developer especializado en crear experiencias digitales de alto rendimiento con interfaces modernas y arquitectura robusta.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="#proyectos" className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 text-base font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all">
                    Ver Proyectos
                  </a>
                  <a href="#contacto" className="inline-flex h-12 items-center justify-center rounded-lg border border-primary/20 bg-primary/5 px-6 text-base font-bold text-primary hover:bg-primary/10 transition-all">
                    Contactar
                  </a>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square w-full max-w-[500px] mx-auto overflow-hidden rounded-2xl bg-slate-800">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" alt="Rodolfo Pérez" className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="absolute -bottom-6 -left-6 hidden sm:block rounded-xl bg-slate-900 p-4 shadow-xl border border-primary/10">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary">
                      <Verified size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">10+ Años</p>
                      <p className="text-xs text-slate-500">Experiencia Real</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experiencia" className="bg-primary/5 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col items-center text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Trayectoria Profesional</h2>
              <div className="mt-2 h-1 w-20 bg-primary rounded-full"></div>
            </div>
            <div className="max-w-3xl mx-auto space-y-8">
              <div className="flex gap-4 group">
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-background-dark text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Briefcase size={20} />
                  </div>
                  <div className="h-full w-px bg-primary/20"></div>
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold">Lead Developer en TechSolutions</h3>
                  <p className="text-sm font-medium text-primary">2021 - Presente</p>
                  <p className="mt-3 text-slate-400">
                    Liderazgo de equipos técnicos para el despliegue de infraestructuras SaaS escalables. Optimización de tiempos de carga en un 40% y migración de legacy systems a React.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 group">
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-background-dark text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <GraduationCap size={20} />
                  </div>
                  <div className="h-full w-px bg-primary/20"></div>
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold">Senior Dev en InnovaSoft</h3>
                  <p className="text-sm font-medium text-primary">2018 - 2021</p>
                  <p className="mt-3 text-slate-400">
                    Desarrollo de aplicaciones web complejas utilizando el stack MERN. Responsable de la integración de APIs de terceros y diseño de bases de datos relacionales.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 group">
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-background-dark text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Terminal size={20} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Fullstack Developer Jr en GlobalTech</h3>
                  <p className="text-sm font-medium text-primary">2015 - 2018</p>
                  <p className="mt-3 text-slate-400">
                    Inicio de carrera profesional enfocado en el mantenimiento de plataformas e-commerce y desarrollo de componentes UI reutilizables.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="habilidades" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Habilidades <span className="text-primary">Técnicas</span></h2>
                <p className="mt-4 text-slate-400">
                  Mi stack tecnológico se centra en la eficiencia y la escalabilidad. Domino las herramientas más modernas del ecosistema web.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {['HTML/CSS', 'React', 'JavaScript', 'TypeScript', 'Supabase', 'Node.js', 'Tailwind CSS', 'Next.js'].map((skill) => (
                    <span key={skill} className="rounded-lg bg-primary/10 px-4 py-2 text-sm font-bold text-primary">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                {[
                  { name: 'Web Development', value: 95 },
                  { name: 'AI Integration', value: 85 },
                  { name: 'UI/UX Design', value: 75 },
                  { name: 'Cloud Infrastructure', value: 80 },
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-bold uppercase tracking-wider">{skill.name}</span>
                      <span className="text-sm font-bold text-primary">{skill.value}%</span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-slate-800">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${skill.value}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="proyectos" className="bg-primary/5 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col items-center text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Proyectos Destacados</h2>
              <div className="mt-2 h-1 w-20 bg-primary rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {loadingProjects ? (
                Array(3).fill(0).map((_, i) => (
                  <div key={i} className="group overflow-hidden rounded-xl border border-primary/10 bg-slate-900 shadow-lg animate-pulse">
                    <div className="aspect-video w-full bg-slate-800"></div>
                    <div className="p-6 space-y-4">
                      <div className="h-6 w-2/3 bg-slate-800 rounded"></div>
                      <div className="h-4 w-full bg-slate-800 rounded"></div>
                      <div className="h-4 w-4/5 bg-slate-800 rounded"></div>
                    </div>
                  </div>
                ))
              ) : projects.length === 0 ? (
                <div className="col-span-full py-12 text-center text-slate-400">
                  <p>Aún no hay proyectos para mostrar.</p>
                </div>
              ) : projects.map((project) => (
                <div key={project.id} className="group overflow-hidden rounded-xl border border-primary/10 bg-slate-900 shadow-lg transition-transform hover:-translate-y-2 flex flex-col">
                  <div className="aspect-video w-full overflow-hidden bg-slate-800 relative">
                    {project.image_url ? (
                      <img src={project.image_url} alt={project.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center bg-slate-800 text-slate-500">
                        <Code size={48} />
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <p className="mt-2 text-sm text-slate-400 flex-1">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies?.map(tag => (
                        <span key={tag} className="rounded bg-primary/10 px-2 py-1 text-[10px] font-bold uppercase text-primary">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="sobre-mi" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
              <div className="order-2 lg:order-1">
                <h2 className="text-3xl font-bold tracking-tight">Sobre <span className="text-primary">Mí</span></h2>
                <div className="mt-6 space-y-4 text-slate-400">
                  <p>
                    Soy un apasionado de la tecnología y la resolución de problemas. Mi enfoque no se limita solo a escribir código, sino a entender las necesidades del negocio para proponer soluciones que realmente aporten valor.
                  </p>
                  <p>
                    Con más de una década en la industria, he pasado por diversas etapas, desde el desarrollo frontend puro hasta la arquitectura de sistemas en la nube. Me motiva aprender constantemente y mantenerme al día con las tendencias del sector.
                  </p>
                  <p>
                    Cuando no estoy frente a la pantalla, me gusta participar en hackathons, mentorizar a desarrolladores junior y explorar nuevas formas de integrar la inteligencia artificial en el día a día del desarrollo de software.
                  </p>
                </div>
                <div className="mt-8 flex gap-6">
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-primary">50+</span>
                    <span className="text-xs uppercase tracking-widest font-bold">Proyectos</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-primary">12</span>
                    <span className="text-xs uppercase tracking-widest font-bold">Certificaciones</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-primary">100%</span>
                    <span className="text-xs uppercase tracking-widest font-bold">Compromiso</span>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="relative aspect-video w-full rounded-2xl bg-primary/10 overflow-hidden shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800" alt="Espacio de trabajo" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="bg-primary/5 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto rounded-2xl bg-background-dark p-8 shadow-2xl border border-primary/10">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold tracking-tight">¿Tienes un proyecto? <span className="text-primary">Hablemos.</span></h2>
                <p className="mt-2 text-slate-400">Cuéntame tu idea y buscaremos la mejor forma de hacerla realidad.</p>
              </div>
              <form className="space-y-6" onSubmit={handleContactSubmit}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="nombre" className="text-sm font-bold uppercase tracking-wider">Nombre</label>
                    <input type="text" id="nombre" name="nombre" value={contactForm.nombre} onChange={e => setContactForm({...contactForm, nombre: e.target.value})} required placeholder="Tu nombre" className="w-full rounded-lg border border-primary/20 bg-primary/5 p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-bold uppercase tracking-wider">Email</label>
                    <input type="email" id="email" name="email" value={contactForm.email} onChange={e => setContactForm({...contactForm, email: e.target.value})} required placeholder="tu@email.com" className="w-full rounded-lg border border-primary/20 bg-primary/5 p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="mensaje" className="text-sm font-bold uppercase tracking-wider">Mensaje</label>
                  <textarea id="mensaje" name="mensaje" value={contactForm.mensaje} onChange={e => setContactForm({...contactForm, mensaje: e.target.value})} required rows={4} placeholder="Cuéntame sobre tu proyecto..." className="w-full rounded-lg border border-primary/20 bg-primary/5 p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"></textarea>
                </div>
                
                {submitStatus === 'success' && (
                  <div className="rounded-lg bg-emerald-500/10 p-4 text-emerald-500 border border-emerald-500/20 text-sm font-medium">
                    ¡Mensaje enviado con éxito! Me pondré en contacto contigo pronto.
                  </div>
                )}
                
                {submitStatus === 'error' && (
                  <div className="rounded-lg bg-red-500/10 p-4 text-red-500 border border-red-500/20 text-sm font-medium">
                    Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.
                  </div>
                )}
                
                <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-primary py-4 text-base font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                  {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-primary/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-white">
                <Code size={14} />
              </div>
              <span className="text-lg font-bold">RP Portfolio</span>
            </div>
            <p className="text-sm text-slate-500">
              © 2026 Rodolfo Pérez Cereedo. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-500 hover:text-primary transition-colors"><Mail size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-primary transition-colors"><LinkIcon size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-primary transition-colors"><Terminal size={20} /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
