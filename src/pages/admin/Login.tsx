import React, { useState } from 'react';
import { Shield, Mail, Lock, Eye, LogIn, Settings, EyeOff, AlertCircle, KeyRound, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

export default function Login() {
  const navigate = useNavigate();
  // Secret access state
  const [hasSecretAccess, setHasSecretAccess] = useState(false);
  const [secretInput, setSecretInput] = useState('');
  const [secretError, setSecretError] = useState(false);

  // Login variables
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSecretSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validar palabra secreta: cifrada base64. 'YASUO' -> 'WUFTVU8='
    if (btoa(secretInput.trim().toUpperCase()) === 'WUFTVU8=') {
      setHasSecretAccess(true);
      setSecretError(false);
    } else {
      setSecretError(true);
      setSecretInput('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate('/admin/dashboard');
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        navigate('/admin/dashboard');
      }
    } catch (err: any) {
      setErrorMsg(err.message === 'Invalid login credentials' ? 'Credenciales incorrectas' : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background-dark text-slate-100 min-h-screen flex flex-col font-display relative overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0, 123, 255, 0.5) 1px, transparent 0)',
          backgroundSize: '24px 24px'
        }}
      />

      {/* Decorative Elements */}
      <div className="fixed bottom-0 left-0 p-8 opacity-20 pointer-events-none hidden lg:block z-0">
        <Shield size={120} className="text-primary" />
      </div>
      <div className="fixed top-20 right-0 p-8 opacity-10 pointer-events-none hidden lg:block z-0">
        <Settings size={120} className="text-primary rotate-12" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Simple Top Navigation */}
        <nav className="w-full px-6 py-4 flex justify-between items-center border-b border-slate-800 bg-background-dark/50 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <div className="text-primary">
              <Shield size={28} />
            </div>
            <span className="text-xl font-bold tracking-tight">Admin<span className="text-primary">Panel</span></span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400 hidden sm:block">¿Necesitas ayuda?</span>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Soporte</a>
          </div>
        </nav>

        <main className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-md">
            {/* Branding/Logo Section */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">Bienvenido de nuevo</h1>
              <p className="text-slate-400">Accede a tu panel de administración</p>
            </div>

            {/* Auth Card / Secret Card */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl shadow-2xl overflow-hidden backdrop-blur-sm">
              {!hasSecretAccess ? (
                <div className="p-8">
                  <div className="mb-6 text-center text-slate-400">
                    <KeyRound size={48} className="mx-auto mb-4 text-primary opacity-50" />
                    <p className="text-sm">Área restringida. Introduce la palabra secreta para continuar.</p>
                  </div>
                  
                  {secretError && (
                    <div className="mb-6 p-3 rounded-lg bg-red-500/10 text-red-500 text-sm flex items-center gap-2 border border-red-500/20">
                      <AlertCircle size={16} />
                      Palabra secreta incorrecta
                    </div>
                  )}

                  <form onSubmit={handleSecretSubmit} className="space-y-6">
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="password" 
                        value={secretInput}
                        onChange={(e) => setSecretInput(e.target.value)}
                        required
                        placeholder="Palabra secreta" 
                        className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm text-white" 
                      />
                    </div>
                    <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                      <span>Acceder</span>
                      <ArrowRight size={18} />
                    </button>
                  </form>
                </div>
              ) : (
                <>
                  {/* Tab Toggle */}
                  <div className="flex border-b border-slate-800">
                    <button 
                      onClick={() => { setIsLogin(true); setErrorMsg(null); }}
                      className={`flex-1 py-4 text-sm font-semibold border-b-2 transition-all ${isLogin ? 'border-primary text-primary bg-primary/5' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
                      Iniciar Sesión
                    </button>
                    <button 
                      onClick={() => { setIsLogin(false); setErrorMsg(null); }}
                      className={`flex-1 py-4 text-sm font-semibold border-b-2 transition-all ${!isLogin ? 'border-primary text-primary bg-primary/5' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
                      Registro
                    </button>
                  </div>

                  <div className="p-8">
                    {errorMsg && (
                      <div className="mb-6 p-3 rounded-lg bg-red-500/10 text-red-500 text-sm flex items-center gap-2 border border-red-500/20">
                        <AlertCircle size={16} />
                        {errorMsg}
                      </div>
                    )}
                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2 text-slate-300">Correo electrónico</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="nombre@empresa.com" 
                        className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm text-white" 
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <label htmlFor="password" className="text-sm font-medium text-slate-300">Contraseña</label>
                      <a href="#" className="text-xs text-primary hover:underline">¿Olvidaste tu contraseña?</a>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="••••••••" 
                        className="w-full pl-10 pr-12 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm text-white" 
                      />
                      <button 
                        type="button" 
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <input type="checkbox" id="remember" className="w-4 h-4 text-primary bg-slate-800 border-slate-700 rounded focus:ring-primary focus:ring-offset-slate-900" />
                    <label htmlFor="remember" className="ml-2 text-sm text-slate-400">Recordar sesión</label>
                  </div>

                  <button disabled={loading} type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                    <span>{loading ? 'Cargando...' : isLogin ? 'Entrar al Panel' : 'Crear Cuenta'}</span>
                    {!loading && <LogIn size={18} />}
                  </button>
                </form>

                {/* Divider */}
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-800"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-slate-900 px-2 text-slate-500">O continúa con</span>
                  </div>
                </div>

                {/* Third Party Integration */}
                <div className="flex flex-col gap-4">
                  <button className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3.9474 10.2264L12 3L20.0526 10.2264V21H3.9474V10.2264Z" fill="#3ECF8E"></path>
                      <path d="M12 3L20.0526 10.2264V21H16.1053V13.8491H7.89474V21H3.9474V10.2264L12 3Z" fill="#3ECF8E"></path>
                    </svg>
                    <span className="text-sm font-medium">Autenticación vía Supabase</span>
                  </button>
                </div>
              </div>
              </>
              )}
            </div>

            {/* Footer Info */}
            <p className="mt-8 text-center text-xs text-slate-400 leading-relaxed">
              Al continuar, aceptas nuestros <a href="#" className="underline hover:text-primary">Términos de Servicio</a> y <a href="#" className="underline hover:text-primary">Política de Privacidad</a>.<br/>
              Powered by <strong>Supabase</strong> Cloud Architecture.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
