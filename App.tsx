
import React, { useState, useEffect, useCallback } from 'react';
import { 
  BookOpen, 
  Award, 
  FileText, 
  ChevronRight, 
  CheckCircle2, 
  ArrowLeft,
  LayoutDashboard,
  BrainCircuit,
  AlertCircle,
  Printer,
  School,
  Lock,
  Mail,
  User,
  LogOut,
  RefreshCcw,
  GraduationCap,
  Download,
  ShieldCheck,
  CheckCircle,
  Trophy,
  BookMarked
} from 'lucide-react';
import { View, Module, UserProfile } from './types';
import { ACADEMIC_PATH, EVALUATION_QUESTIONS } from './constants';
import { getTutorExplanation } from './geminiService';
import { supabase } from './supabaseClient';

// --- Componente de Carga ---
const LoadingScreen = () => (
  <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center text-white">
    <div className="relative">
      <div className="w-20 h-20 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
      <School className="absolute inset-0 m-auto text-blue-500 animate-pulse" size={32} />
    </div>
    <p className="mt-6 font-black uppercase tracking-[0.4em] text-[10px] text-blue-400">Iniciando Campus Virtual</p>
  </div>
);

// --- Autenticación ---
const AuthView: React.FC<{ onAuthSuccess: (user: any) => void }> = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        const { data, error: loginError } = await supabase.auth.signInWithPassword({ email, password });
        if (loginError) throw loginError;
        onAuthSuccess(data.user);
      } else {
        const { data, error: signUpError } = await supabase.auth.signUp({ 
          email, password,
          options: { data: { full_name: fullName, id_number: idNumber } }
        });
        if (signUpError) throw signUpError;
        if (data.user) onAuthSuccess(data.user);
      }
    } catch (err: any) {
      setError(err.message === "Invalid login credentials" ? "Credenciales inválidas" : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#020617] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-md bg-white/5 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl p-8 border border-white/10 relative z-10 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-600/20">
            <School className="text-white w-10 h-10" />
          </div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter">EduArchive</h2>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">Campus Digital</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {!isLogin && (
            <input 
              type="text" required placeholder="Nombre Completo"
              className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-blue-500 transition-all font-medium"
              value={fullName} onChange={(e) => setFullName(e.target.value)}
            />
          )}
          {!isLogin && (
            <input 
              type="text" required placeholder="Cédula de Identidad"
              className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-blue-500 transition-all font-medium"
              value={idNumber} onChange={(e) => setIdNumber(e.target.value)}
            />
          )}
          <input 
            type="email" required placeholder="Correo Electrónico"
            className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-blue-500 transition-all font-medium"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" required placeholder="Contraseña (mín 6 caracteres)"
            className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-blue-500 transition-all font-medium"
            value={password} onChange={(e) => setPassword(e.target.value)}
          />

          {error && <div className="text-red-400 text-xs font-bold text-center py-2">{error}</div>}

          <button 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2 uppercase tracking-widest text-sm"
          >
            {loading ? <RefreshCcw className="animate-spin" /> : (isLogin ? 'Entrar' : 'Matricularme')}
          </button>
        </form>

        <button 
          onClick={() => setIsLogin(!isLogin)}
          className="w-full text-center mt-6 text-xs text-white/50 font-bold uppercase tracking-widest hover:text-white transition-colors"
        >
          {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Ingresa'}
        </button>
      </div>
    </div>
  );
};

// --- Header ---
const Header: React.FC<{ onViewChange: (v: View) => void, onLogout: () => void, profile: any }> = ({ onViewChange, onLogout, profile }) => (
  <header className="bg-[#020617]/80 backdrop-blur-md sticky top-0 z-50 no-print border-b border-white/5">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onViewChange(View.LANDING)}>
        <School className="w-8 h-8 text-blue-500 group-hover:scale-110 transition-transform" />
        <span className="font-black text-white text-lg tracking-tight">EduArchive <span className="text-blue-500">Lasallista</span></span>
      </div>
      <div className="flex items-center gap-4">
        <button onClick={() => onViewChange(View.DASHBOARD)} className="text-white/70 hover:text-white transition-colors font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
          <LayoutDashboard size={16} /> <span className="hidden sm:inline">Panel</span>
        </button>
        <button onClick={onLogout} className="text-red-400 hover:text-red-300 transition-colors font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
          <LogOut size={16} /> <span className="hidden sm:inline">Salir</span>
        </button>
      </div>
    </div>
  </header>
);

// --- Dashboard ---
const Dashboard: React.FC<{ profile: UserProfile, onSelectModule: (m: Module) => void, onStartExam: () => void, onViewCert: () => void }> = ({ profile, onSelectModule, onStartExam, onViewCert }) => {
  const progress = (profile.completed_modules.length / ACADEMIC_PATH.length) * 100;
  const isReady = profile.completed_modules.length >= 4;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in slide-in-from-bottom duration-700">
      {/* Hero Stats */}
      <div className="grid lg:grid-cols-3 gap-6 mb-12">
        <div className="lg:col-span-2 bg-gradient-to-br from-blue-600 to-blue-800 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-blue-600/20">
          <div className="relative z-10">
            <h1 className="text-4xl font-black mb-2 leading-none uppercase tracking-tighter">Bienvenido, {profile.full_name.split(' ')[0]}</h1>
            <p className="text-blue-100 font-bold text-xs uppercase tracking-[0.3em]">C.C. {profile.id_number} • Estudiante Técnico</p>
            <div className="mt-8 flex items-end gap-6">
              <div>
                <p className="text-[10px] font-black uppercase text-blue-200 mb-1">Tu Progreso</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black leading-none">{progress.toFixed(0)}</span>
                  <span className="text-xl font-bold opacity-50">%</span>
                </div>
              </div>
              <div className="flex-grow h-3 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
              </div>
            </div>
          </div>
          <School className="absolute top-0 right-0 p-10 opacity-10 rotate-12" size={300} />
        </div>
        <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <Trophy className="text-yellow-500 mb-4" size={40} />
            <h3 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tighter">Estado de Grado</h3>
            <p className="text-slate-400 text-xs font-bold leading-relaxed">
              {profile.exam_passed 
                ? "¡Felicidades! Eres Técnico en Archivo." 
                : isReady 
                ? "Tienes los módulos necesarios para tu examen." 
                : `Te faltan ${4 - profile.completed_modules.length} módulos para el examen.`}
            </p>
          </div>
          <div className="mt-8">
            {profile.exam_passed ? (
              <button onClick={onViewCert} className="w-full bg-blue-900 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 text-xs uppercase tracking-widest">
                <Download size={16} /> Descargar Título
              </button>
            ) : isReady ? (
              <button onClick={onStartExam} className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 text-xs uppercase tracking-widest">
                Iniciar Evaluación
              </button>
            ) : (
              <div className="w-full bg-slate-100 text-slate-400 font-black py-4 rounded-2xl text-center text-[10px] uppercase tracking-widest">Bloqueado</div>
            )}
          </div>
        </div>
      </div>

      {/* Modules */}
      <h2 className="text-xl font-black text-slate-900 mb-8 uppercase tracking-widest flex items-center gap-2">
        <BookMarked className="text-blue-600" size={20} /> Plan de Estudios
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ACADEMIC_PATH.map((module) => (
          <div 
            key={module.id} 
            onClick={() => onSelectModule(module)}
            className="group bg-white p-8 rounded-[2rem] border border-slate-100 hover:border-blue-600 hover:shadow-xl transition-all cursor-pointer flex flex-col"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                <BookOpen size={24} />
              </div>
              {profile.completed_modules.includes(module.id) && (
                <CheckCircle className="text-green-500" />
              )}
            </div>
            <h3 className="font-black text-lg text-slate-800 mb-2 leading-tight group-hover:text-blue-600 transition-colors uppercase tracking-tight">{module.title}</h3>
            <p className="text-xs text-slate-400 font-medium mb-8 flex-grow leading-relaxed">{module.description}</p>
            <div className="flex items-center justify-between pt-4 border-t border-slate-50 text-[9px] font-black uppercase tracking-widest text-slate-400">
              <span>Semestre {module.semester}</span>
              <span className="flex items-center gap-1 group-hover:text-blue-600">Estudiar <ChevronRight size={14}/></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Landing ---
const LandingPage: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <div className="min-h-[calc(100vh-4rem)] flex flex-col bg-white">
    <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 grid lg:grid-cols-2 gap-20 items-center">
      <div>
        <div className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-blue-200">Resolución 02-033 de 2024</div>
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[0.9] mb-8 uppercase tracking-tighter">Técnico en <br/> <span className="text-blue-600">Archivo</span> y Registro</h1>
        <p className="text-xl text-slate-500 mb-12 max-w-lg font-medium leading-relaxed">Conviértete en experto en gestión documental con certificación oficial inmediata. Formación basada en la Ley 594 del AGN.</p>
        <button onClick={onStart} className="bg-blue-600 text-white px-10 py-5 rounded-3xl font-black text-xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-600/20 flex items-center gap-3">
          ENTRAR AL CAMPUS <ChevronRight size={24} />
        </button>
      </div>
      <div className="relative hidden lg:block">
        <div className="rounded-[3rem] overflow-hidden shadow-2xl rotate-3 scale-95 border-8 border-white">
          <img src="https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=800" alt="Archivo" />
        </div>
        <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-50 flex items-center gap-4 animate-bounce">
           <Trophy className="text-yellow-500" size={32} />
           <div>
             <p className="font-black text-slate-900 leading-none text-lg">CERTIFICADO</p>
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Oficial Colombia</p>
           </div>
        </div>
      </div>
    </div>
  </div>
);

// --- App Principal ---
export default function App() {
  const [currentView, setCurrentView] = useState<View>(View.LANDING);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
      if (!error && data) {
        setProfile(data);
      } else {
        // FALLBACK: Si no hay perfil en la DB, creamos uno local basado en la sesión
        const { data: session } = await supabase.auth.getSession();
        const meta = session.session?.user.user_metadata;
        const fallbackProfile: UserProfile = {
          id: userId,
          full_name: meta?.full_name || 'Estudiante',
          id_number: meta?.id_number || 'N/A',
          completed_modules: [],
          exam_passed: false,
          exam_score: 0
        };
        // Intentar crear en DB de fondo, pero ya tenemos el local listo
        await supabase.from('profiles').upsert(fallbackProfile);
        setProfile(fallbackProfile);
      }
    } catch (e) {
      console.warn("DB offline, usando perfil local");
    }
  };

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session?.user) {
        setUser(data.session.user);
        await fetchProfile(data.session.user.id);
        setCurrentView(View.DASHBOARD);
      }
      setLoading(false);
    };
    init();
  }, []);

  const handleAuthSuccess = async (authUser: any) => {
    setUser(authUser);
    await fetchProfile(authUser.id);
    setCurrentView(View.DASHBOARD);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    setCurrentView(View.LANDING);
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user || !profile) return;
    const newProfile = { ...profile, ...updates };
    setProfile(newProfile); // Actualización optimista de UI
    try {
      await supabase.from('profiles').update(updates).eq('id', user.id);
    } catch (e) { console.error("Error al sincronizar"); }
  };

  if (loading) return <LoadingScreen />;

  return (
    <div className="min-h-screen bg-slate-50">
      {user && profile && (
        <Header onViewChange={setCurrentView} onLogout={handleLogout} profile={profile} />
      )}
      
      <main>
        {currentView === View.LANDING && <LandingPage onStart={() => user ? setCurrentView(View.DASHBOARD) : setCurrentView(View.AUTH)} />}
        {currentView === View.AUTH && <AuthView onAuthSuccess={handleAuthSuccess} />}
        
        {currentView === View.DASHBOARD && profile && (
          <Dashboard 
            profile={profile} 
            onSelectModule={(m) => { setSelectedModule(m); setCurrentView(View.LEARNING); }} 
            onStartExam={() => setCurrentView(View.EVALUATION)} 
            onViewCert={() => setCurrentView(View.CERTIFICATE)} 
          />
        )}

        {currentView === View.LEARNING && selectedModule && profile && (
          <LearningModule 
            module={selectedModule} 
            onBack={() => setCurrentView(View.DASHBOARD)} 
            onComplete={async () => {
              const current = profile.completed_modules;
              if (!current.includes(selectedModule.id)) {
                await updateProfile({ completed_modules: [...current, selectedModule.id] });
              }
              setCurrentView(View.DASHBOARD);
            }} 
          />
        )}

        {currentView === View.EVALUATION && profile && (
          <EvaluationProcess onFinish={async (score) => {
            const passed = score >= 80;
            await updateProfile({ exam_passed: passed, exam_score: Math.round(score) });
            if (passed) setCurrentView(View.CERTIFICATE);
            else {
              alert(`Puntaje: ${Math.round(score)}%. Necesitas mínimo 80%.`);
              setCurrentView(View.DASHBOARD);
            }
          }} />
        )}

        {currentView === View.CERTIFICATE && profile && (
          <FinalCertificate profile={profile} onBack={() => setCurrentView(View.DASHBOARD)} />
        )}
      </main>

      <footer className="bg-white py-12 px-6 border-t border-slate-100 text-center no-print">
         <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">EduArchive Lasallista • Bogotá 2024</p>
      </footer>
    </div>
  );
}

// --- Componentes de Apoyo ---

const LearningModule: React.FC<{ module: Module, onBack: () => void, onComplete: () => void }> = ({ module, onBack, onComplete }) => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTutorExplanation(module.title).then(t => { setText(t); setLoading(false); });
  }, [module.title]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-in fade-in duration-500">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 font-black mb-8 hover:text-blue-600 transition-colors">
        <ArrowLeft size={16} /> VOLVER
      </button>
      <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-blue-900 p-12 text-white">
          <h1 className="text-3xl font-black uppercase tracking-tighter">{module.title}</h1>
          <p className="text-blue-200 mt-2 font-medium">{module.description}</p>
        </div>
        <div className="p-12">
          <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-2"><BrainCircuit className="text-blue-600"/> Tutor IA Lasallista</h3>
          {loading ? (
            <div className="space-y-4 animate-pulse">
              <div className="h-4 bg-slate-100 rounded w-3/4"></div>
              <div className="h-4 bg-slate-100 rounded w-full"></div>
              <div className="h-4 bg-slate-100 rounded w-2/3"></div>
            </div>
          ) : (
            <div className="prose prose-slate max-w-none text-slate-600 font-medium leading-relaxed whitespace-pre-wrap mb-12">
              {text}
            </div>
          )}
          <button onClick={onComplete} className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl hover:bg-blue-700 transition-all uppercase tracking-widest text-sm">
            Marcar como Finalizado
          </button>
        </div>
      </div>
    </div>
  );
};

const EvaluationProcess: React.FC<{ onFinish: (s: number) => void }> = ({ onFinish }) => {
  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState<Record<number, number>>({});
  const q = EVALUATION_QUESTIONS[idx];

  const handleNext = () => {
    if (idx < EVALUATION_QUESTIONS.length - 1) setIdx(idx + 1);
    else {
      const score = EVALUATION_QUESTIONS.reduce((a, currentQ) => a + (ans[currentQ.id] === currentQ.correctAnswer ? 1 : 0), 0);
      onFinish((score / EVALUATION_QUESTIONS.length) * 100);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="bg-white rounded-[3.5rem] p-12 shadow-2xl border border-slate-100">
        <div className="flex justify-between mb-8 text-[10px] font-black text-blue-600 uppercase tracking-widest">
          <span>Pregunta {idx + 1}/20</span>
          <span>{((idx + 1) / 20 * 100).toFixed(0)}%</span>
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-10 leading-tight">{q.text}</h2>
        <div className="space-y-3 mb-12">
          {q.options.map((o, i) => (
            <button 
              key={i} 
              onClick={() => setAns({ ...ans, [q.id]: i })}
              className={`w-full text-left p-6 rounded-2xl border-2 transition-all font-bold ${ans[q.id] === i ? 'border-blue-600 bg-blue-50 text-blue-900' : 'border-slate-50 bg-slate-50 text-slate-600 hover:border-blue-200'}`}
            >
              {o}
            </button>
          ))}
        </div>
        <button 
          disabled={ans[q.id] === undefined} 
          onClick={handleNext}
          className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl disabled:opacity-30 uppercase tracking-widest text-sm"
        >
          {idx === 19 ? 'Finalizar' : 'Continuar'}
        </button>
      </div>
    </div>
  );
};

const FinalCertificate: React.FC<{ profile: UserProfile, onBack: () => void }> = ({ profile, onBack }) => (
  <div className="max-w-5xl mx-auto px-6 py-16">
    <div className="flex justify-between items-center mb-8 no-print">
      <button onClick={onBack} className="text-slate-400 font-black flex items-center gap-2"><ArrowLeft size={16}/> VOLVER</button>
      <button onClick={() => window.print()} className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl flex items-center gap-2"><Printer size={18}/> IMPRIMIR TÍTULO</button>
    </div>
    <div className="bg-white p-20 rounded-sm border-[20px] border-blue-900/5 text-center relative overflow-hidden print:border-[10px] print:shadow-none shadow-2xl">
      <School className="w-20 h-20 text-blue-900 mx-auto mb-8" />
      <h2 className="text-blue-900 font-black tracking-[0.5em] uppercase text-[10px] mb-4">República de Colombia • Institución Lasallista</h2>
      <div className="h-px bg-slate-200 w-24 mx-auto mb-12"></div>
      <h3 className="text-slate-400 font-serif italic text-2xl mb-4">Otorga el título de:</h3>
      <h1 className="text-5xl md:text-6xl font-black text-blue-900 uppercase mb-12 tracking-tighter">Técnico en Archivo</h1>
      <p className="text-slate-400 font-serif italic text-2xl mb-2">A:</p>
      <p className="text-5xl font-serif font-black text-slate-900 mb-2 border-b-2 border-slate-100 inline-block px-8 pb-2">{profile.full_name}</p>
      <p className="text-slate-400 font-black tracking-widest text-sm mb-16 uppercase">C.C. No. {profile.id_number}</p>
      <p className="max-w-2xl mx-auto text-slate-500 text-xs leading-relaxed font-medium mb-20 px-10">Por haber cursado y aprobado satisfactoriamente los módulos académicos correspondientes al programa de formación técnica laboral, bajo cumplimiento de la Ley 594 de 2000.</p>
      <div className="grid grid-cols-2 gap-24 pt-12 border-t border-slate-100 max-w-3xl mx-auto">
        <div><p className="font-black text-slate-900 uppercase text-[10px]">Rectoría</p></div>
        <div><p className="font-black text-slate-900 uppercase text-[10px]">Secretaría General</p></div>
      </div>
      <div className="mt-16 text-[9px] font-black text-slate-300 uppercase tracking-widest">Acta No. {Math.floor(Math.random()*1000)+200} de 2024</div>
    </div>
  </div>
);
