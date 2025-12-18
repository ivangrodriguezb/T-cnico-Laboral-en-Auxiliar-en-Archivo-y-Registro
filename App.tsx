
import React, { useState, useEffect, useRef } from 'react';
import { 
  School, BookOpen, Award, CheckCircle2, ChevronRight, 
  ArrowLeft, Lock, LogOut, User, FileText, PlayCircle,
  Trophy, GraduationCap, AlertTriangle, RefreshCw, BarChart3
} from 'lucide-react';
import { View, Module, UserProfile, QuizQuestion } from './types';
import { ACADEMIC_PATH } from './constants';
import { supabase } from './supabaseClient';

export default function App() {
  const [view, setView] = useState<View>(View.LANDING);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [activeModule, setActiveModule] = useState<Module | null>(null);
  const [loading, setLoading] = useState(true);

  // --- Auth & Profile Sync ---
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setUser(session.user);
        syncProfile(session.user.id);
      }
      setLoading(false);
    });
  }, []);

  const syncProfile = async (uid: string) => {
    const { data, error } = await supabase.from('profiles').select('*').eq('id', uid).single();
    if (data) {
      setProfile(data);
    } else {
      const newP: UserProfile = {
        id: uid,
        full_name: user?.user_metadata?.full_name || 'Estudiante',
        id_number: user?.user_metadata?.id_number || 'N/A',
        completed_module_ids: [],
        current_module_index: 0,
        is_certified: false
      };
      await supabase.from('profiles').upsert(newP);
      setProfile(newP);
    }
  };

  const handleLogout = () => {
    supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    setView(View.LANDING);
  };

  if (loading) return <LoadingScreen />;

  return (
    <div className="min-h-screen">
      {view !== View.LANDING && view !== View.AUTH && (
        <nav className="bg-[#064e3b] text-white p-4 sticky top-0 z-50 shadow-xl border-b border-emerald-400/20 no-print">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView(View.DASHBOARD)}>
              <School className="text-[#ffc123] w-8 h-8" />
              <span className="font-black text-xl tracking-tighter uppercase italic">EduArchive <span className="text-[#ffc123]">Pro</span></span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-emerald-300 uppercase tracking-widest">Estudiante Activo</p>
                <p className="text-xs font-bold">{profile?.full_name}</p>
              </div>
              <button onClick={handleLogout} className="p-2 hover:bg-white/10 rounded-full transition-all">
                <LogOut size={20} className="text-emerald-300" />
              </button>
            </div>
          </div>
        </nav>
      )}

      {view === View.LANDING && <Landing onStart={() => setView(user ? View.DASHBOARD : View.AUTH)} />}
      {view === View.AUTH && <Auth onSuccess={(u) => { setUser(u); syncProfile(u.id); setView(View.DASHBOARD); }} />}
      {view === View.DASHBOARD && profile && (
        <Dashboard 
          profile={profile} 
          onSelectModule={(m) => { setActiveModule(m); setView(View.LEARNING); }} 
        />
      )}
      {view === View.LEARNING && activeModule && (
        <LearningView 
          module={activeModule} 
          onQuiz={() => setView(View.QUIZ)} 
          onBack={() => setView(View.DASHBOARD)} 
        />
      )}
      {view === View.QUIZ && activeModule && profile && (
        <QuizView 
          module={activeModule} 
          onFail={() => setView(View.DASHBOARD)}
          onPass={async () => {
            const nextIdx = profile.current_module_index + 1;
            const updated = {
              completed_module_ids: [...new Set([...profile.completed_module_ids, activeModule.id])],
              current_module_index: nextIdx,
              is_certified: nextIdx >= ACADEMIC_PATH.length
            };
            setProfile({ ...profile, ...updated });
            await supabase.from('profiles').update(updated).eq('id', profile.id);
            setView(updated.is_certified ? View.CERTIFICATE : View.DASHBOARD);
          }}
        />
      )}
      {view === View.CERTIFICATE && profile && <CertificateView profile={profile} />}
    </div>
  );
}

// --- Sub-components ---

function Landing({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-edu flex flex-col justify-center items-center text-white px-6">
      <div className="max-w-4xl text-center space-y-8 animate-slide">
        <School className="w-32 h-32 text-[#ffc123] mx-auto animate-float" />
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none italic">
          Domina la <br/> <span className="text-[#ffc123]">Archivística</span>
        </h1>
        <p className="text-xl md:text-2xl font-light text-emerald-100 max-w-2xl mx-auto leading-relaxed">
          Programa Técnico de Alto Nivel. Sin atajos, sin IA. Solo conocimiento puro para profesionales del futuro.
        </p>
        <button 
          onClick={onStart}
          className="bg-[#ffc123] text-[#064e3b] px-12 py-5 rounded-full font-black text-2xl hover:bg-white transition-all transform hover:scale-110 pulse-btn shadow-2xl"
        >
          INICIAR MATRÍCULA
        </button>
      </div>
    </div>
  );
}

function Auth({ onSuccess }: { onSuccess: (u: any) => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', name: '', idNum: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password });
        if (error) throw error;
        onSuccess(data.user);
      } else {
        const { data, error } = await supabase.auth.signUp({ 
          email: form.email, 
          password: form.password,
          options: { data: { full_name: form.name, id_number: form.idNum } }
        });
        if (error) throw error;
        onSuccess(data.user);
      }
    } catch (e: any) { alert(e.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-emerald-50">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl p-10 border-t-[10px] border-[#ffc123]">
        <h2 className="text-3xl font-black text-[#064e3b] mb-8 uppercase italic">{isLogin ? 'Ingresar' : 'Nuevo Registro'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <input 
                placeholder="Nombre Completo" required
                className="w-full p-4 bg-emerald-50/50 rounded-2xl border-none focus:ring-2 focus:ring-[#ffc123]"
                value={form.name} onChange={e => setForm({...form, name: e.target.value})}
              />
              <input 
                placeholder="Documento de Identidad" required
                className="w-full p-4 bg-emerald-50/50 rounded-2xl border-none focus:ring-2 focus:ring-[#ffc123]"
                value={form.idNum} onChange={e => setForm({...form, idNum: e.target.value})}
              />
            </>
          )}
          <input 
            type="email" placeholder="Correo" required
            className="w-full p-4 bg-emerald-50/50 rounded-2xl border-none focus:ring-2 focus:ring-[#ffc123]"
            value={form.email} onChange={e => setForm({...form, email: e.target.value})}
          />
          <input 
            type="password" placeholder="Contraseña" required
            className="w-full p-4 bg-emerald-50/50 rounded-2xl border-none focus:ring-2 focus:ring-[#ffc123]"
            value={form.password} onChange={e => setForm({...form, password: e.target.value})}
          />
          <button 
            className="w-full bg-[#064e3b] text-white py-5 rounded-2xl font-black text-lg hover:bg-[#065f46] transition-all flex justify-center items-center gap-2"
            disabled={loading}
          >
            {loading ? <RefreshCw className="animate-spin" /> : (isLogin ? 'ENTRAR' : 'MATRICULARME')}
          </button>
        </form>
        <p className="mt-8 text-center text-sm font-bold text-emerald-800 cursor-pointer" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? '¿No tienes cuenta? Crea una' : '¿Ya tienes cuenta? Ingresa'}
        </p>
      </div>
    </div>
  );
}

function Dashboard({ profile, onSelectModule }: { profile: UserProfile, onSelectModule: (m: Module) => void }) {
  return (
    <div className="max-w-7xl mx-auto p-6 md:p-12 animate-slide">
      <div className="bg-gradient-to-r from-[#064e3b] to-emerald-800 rounded-[3rem] p-12 text-white shadow-2xl flex flex-col md:flex-row justify-between items-center gap-8 mb-16 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 opacity-10">
          <GraduationCap size={400} />
        </div>
        <div className="relative z-10">
          <h2 className="text-4xl font-black mb-2 tracking-tighter uppercase italic">¡Hola, {profile.full_name.split(' ')[0]}!</h2>
          <p className="text-emerald-300 font-bold uppercase tracking-widest text-xs">Progreso Técnico General</p>
          <div className="mt-8 flex items-end gap-2">
            <span className="text-7xl font-black text-[#ffc123]">{(profile.current_module_index / ACADEMIC_PATH.length * 100).toFixed(0)}%</span>
            <span className="text-xl font-bold mb-4">Completado</span>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 min-w-[300px] text-center">
          <Trophy className="mx-auto mb-4 text-[#ffc123]" size={48} />
          <p className="font-black text-sm uppercase">Próximo Objetivo:</p>
          <p className="text-lg font-bold text-emerald-200">
            {ACADEMIC_PATH[profile.current_module_index]?.title || '¡Certificación!'}
          </p>
        </div>
      </div>

      <h3 className="text-2xl font-black text-[#064e3b] mb-10 uppercase tracking-widest flex items-center gap-3">
        <BookOpen size={32} className="text-[#ffc123]" /> Módulos del Programa
      </h3>
      
      <div className="grid lg:grid-cols-2 gap-8">
        {ACADEMIC_PATH.map((mod, idx) => {
          const isLocked = idx > profile.current_module_index;
          const isDone = idx < profile.current_module_index;
          const isActive = idx === profile.current_module_index;

          return (
            <div 
              key={mod.id}
              onClick={() => !isLocked && onSelectModule(mod)}
              className={`card-hover p-10 rounded-[2.5rem] border-2 transition-all relative ${
                isLocked ? 'bg-slate-100 border-slate-200 opacity-60' : 
                isDone ? 'bg-white border-emerald-500' : 'bg-white border-[#ffc123] shadow-lg shadow-[#ffc123]/20'
              } ${!isLocked && 'cursor-pointer'}`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl ${isLocked ? 'bg-slate-200 text-slate-400' : 'bg-[#064e3b] text-[#ffc123]'}`}>
                  <FileText size={28} />
                </div>
                {isLocked ? <Lock className="text-slate-400" /> : isDone ? <CheckCircle2 className="text-emerald-500" /> : null}
              </div>
              <h4 className="text-2xl font-black text-[#064e3b] mb-2 uppercase italic">{mod.title}</h4>
              <p className="text-slate-500 font-medium mb-8 leading-relaxed">{mod.description}</p>
              
              <div className="flex items-center gap-4">
                <div className="h-2 flex-grow bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${isDone ? 'bg-emerald-500' : isActive ? 'bg-[#ffc123]' : 'bg-slate-300'}`} style={{ width: isDone ? '100%' : isActive ? '10%' : '0' }}></div>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  {isLocked ? 'Bloqueado' : isDone ? 'Completo' : 'Actual'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LearningView({ module, onQuiz, onBack }: { module: Module, onQuiz: () => void, onBack: () => void }) {
  const [activeSub, setActiveSub] = useState(0);
  const isLast = activeSub === module.subModules.length - 1;
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSub]);

  return (
    <div className="max-w-6xl mx-auto p-6 md:py-16">
      <button onClick={onBack} className="flex items-center gap-2 text-[#064e3b] font-black mb-8 hover:translate-x-[-4px] transition-transform uppercase text-sm tracking-widest">
        <ArrowLeft /> Volver al Tablero
      </button>

      <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border-2 border-[#ffc123]/20">
        <div className="bg-[#064e3b] p-12 text-white flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-4">
            <h3 className="text-4xl font-black uppercase italic leading-none">{module.title}</h3>
            <div className="flex gap-2">
              {module.subModules.map((_, i) => (
                <div key={i} className={`h-1.5 w-12 rounded-full ${i <= activeSub ? 'bg-[#ffc123]' : 'bg-white/20'}`}></div>
              ))}
            </div>
          </div>
          <span className="text-[10px] font-black text-emerald-300 uppercase tracking-[0.3em]">Módulo Académico</span>
        </div>

        <div className="grid lg:grid-cols-4 min-h-[600px]">
          <div className="lg:col-span-1 bg-emerald-50/50 border-r border-emerald-100 p-8 space-y-4">
            {module.subModules.map((sub, i) => (
              <div 
                key={sub.id}
                onClick={() => i <= activeSub && setActiveSub(i)}
                className={`p-4 rounded-2xl font-bold text-sm cursor-pointer transition-all ${
                  i === activeSub ? 'bg-[#064e3b] text-[#ffc123] shadow-lg scale-105' : 
                  i < activeSub ? 'text-emerald-800 hover:bg-emerald-100' : 'text-slate-300 cursor-not-allowed'
                }`}
              >
                {i + 1}. {sub.title}
              </div>
            ))}
          </div>

          <div className="lg:col-span-3 p-12 space-y-12 overflow-y-auto max-h-[700px] scrollbar-hide" ref={contentRef}>
            <div className="space-y-8 animate-slide">
              <h2 className="text-4xl font-black text-[#064e3b] leading-tight">{module.subModules[activeSub].title}</h2>
              {module.subModules[activeSub].imageUrl && (
                <img src={module.subModules[activeSub].imageUrl} className="w-full h-80 object-cover rounded-[2.5rem] shadow-xl" />
              )}
              {module.subModules[activeSub].videoUrl && (
                <div className="bg-black rounded-[2.5rem] aspect-video flex items-center justify-center overflow-hidden">
                  <video controls className="w-full">
                    <source src={module.subModules[activeSub].videoUrl} type="video/mp4" />
                  </video>
                </div>
              )}
              <div className="text-xl text-slate-600 leading-relaxed font-medium whitespace-pre-wrap">
                {module.subModules[activeSub].content}
              </div>
            </div>

            <div className="pt-12 border-t border-emerald-50">
              {isLast ? (
                <button 
                  onClick={onQuiz}
                  className="w-full bg-[#ffc123] text-[#064e3b] py-6 rounded-3xl font-black text-2xl hover:bg-[#064e3b] hover:text-white transition-all transform hover:scale-[1.02] shadow-xl flex items-center justify-center gap-3 pulse-btn"
                >
                  <BarChart3 /> PRESENTAR EVALUACIÓN
                </button>
              ) : (
                <button 
                  onClick={() => setActiveSub(activeSub + 1)}
                  className="w-full bg-[#064e3b] text-white py-6 rounded-3xl font-black text-xl hover:bg-[#065f46] transition-all flex items-center justify-center gap-2"
                >
                  SIGUIENTE LECCIÓN <ChevronRight />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuizView({ module, onPass, onFail }: { module: Module, onPass: () => void, onFail: () => void }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const score = answers.reduce((acc, ans, i) => acc + (ans === module.quiz[i].correctAnswer ? 1 : 0), 0);
  const isPass = score === module.quiz.length;

  const handleSelect = (idx: number) => {
    const newAns = [...answers, idx];
    if (current < module.quiz.length - 1) {
      setAnswers(newAns);
      setCurrent(current + 1);
    } else {
      setAnswers(newAns);
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6">
        <div className="w-full max-w-2xl bg-white p-12 rounded-[3.5rem] shadow-2xl text-center border-t-[15px] border-[#ffc123]">
          {isPass ? (
            <>
              <Trophy className="text-[#ffc123] w-24 h-24 mx-auto mb-8 animate-float" />
              <h2 className="text-5xl font-black text-[#064e3b] mb-4 uppercase italic">¡Perfección!</h2>
              <p className="text-xl text-slate-500 mb-12">Has demostrado dominio total del módulo. Puedes avanzar.</p>
              <button onClick={onPass} className="bg-[#064e3b] text-white px-12 py-5 rounded-3xl font-black text-2xl hover:scale-105 transition-all">
                CONTINUAR PROGRESO
              </button>
            </>
          ) : (
            <>
              <AlertTriangle className="text-red-500 w-24 h-24 mx-auto mb-8 animate-pulse" />
              <h2 className="text-5xl font-black text-[#064e3b] mb-4 uppercase italic">Aún te falta</h2>
              <p className="text-xl text-slate-500 mb-8">Puntaje: {score} / {module.quiz.length}. <br/> Se requiere 100% para aprobar.</p>
              <div className="p-8 bg-red-50 rounded-3xl border border-red-100 mb-12">
                <p className="text-red-800 font-bold uppercase tracking-widest text-xs mb-2">Consejo Académico</p>
                <p className="text-red-600">Relee con cuidado los conceptos legales y el ciclo vital. La precisión es clave en el archivo.</p>
              </div>
              <button onClick={onFail} className="bg-red-500 text-white px-12 py-5 rounded-3xl font-black text-2xl hover:bg-red-600 transition-all">
                REINTENTAR MÓDULO
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-20 px-6">
      <div className="bg-white rounded-[3.5rem] p-12 shadow-2xl border-2 border-emerald-50">
        <div className="flex justify-between items-center mb-12">
          <span className="text-emerald-500 font-black tracking-widest text-xs uppercase">Evaluación de Módulo</span>
          <span className="bg-emerald-50 text-emerald-800 px-4 py-2 rounded-full text-xs font-black">{current + 1} / {module.quiz.length}</span>
        </div>
        <h3 className="text-3xl font-black text-[#064e3b] mb-12 leading-tight italic animate-slide">{module.quiz[current].question}</h3>
        <div className="space-y-4">
          {module.quiz[current].options.map((opt, i) => (
            <button 
              key={i}
              onClick={() => handleSelect(i)}
              className="w-full text-left p-6 rounded-2xl bg-emerald-50/50 hover:bg-[#ffc123] hover:text-[#064e3b] border-2 border-transparent transition-all font-bold text-lg"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function CertificateView({ profile }: { profile: UserProfile }) {
  return (
    <div className="max-w-5xl mx-auto py-20 px-6 animate-slide">
      <div className="no-print mb-12 text-center space-y-4">
        <h2 className="text-4xl font-black text-[#064e3b] uppercase italic">¡Felicidades, Técnico Profesional!</h2>
        <p className="text-slate-500 font-bold">Has completado los estándares de formación técnica laboral de EduArchive Pro.</p>
        <button onClick={() => window.print()} className="bg-[#064e3b] text-white px-10 py-5 rounded-full font-black flex items-center gap-2 mx-auto hover:scale-105 transition-all shadow-xl">
          DESCARGAR TÍTULO OFICIAL <GraduationCap />
        </button>
      </div>

      <div className="bg-white p-20 shadow-[0_50px_100px_-12px_rgba(6,78,59,0.3)] border-[30px] border-emerald-900/5 relative overflow-hidden print:shadow-none print:border-[10px]">
        <div className="absolute top-0 right-0 p-10 opacity-5">
           <School size={500} />
        </div>
        <div className="text-center relative z-10">
          <School className="text-emerald-900 w-24 h-24 mx-auto mb-10" />
          <h2 className="text-emerald-900 font-black tracking-[0.6em] uppercase text-xs mb-10">República de Colombia • Institución EduArchive</h2>
          <h3 className="text-slate-400 font-serif italic text-3xl mb-4">Se otorga el presente título de:</h3>
          <h1 className="text-6xl md:text-8xl font-black text-emerald-900 uppercase italic mb-12 tracking-tighter leading-none">Auxiliar en <br/> Archivo</h1>
          <p className="text-2xl text-slate-400 italic font-serif mb-4">A favor del ciudadano:</p>
          <p className="text-6xl font-black text-slate-900 mb-4 border-b-4 border-emerald-100 inline-block pb-4 px-20">{profile.full_name}</p>
          <p className="text-slate-400 font-black tracking-[0.3em] uppercase text-sm mb-20">Identificado con Cédula No. {profile.id_number}</p>
          <p className="max-w-3xl mx-auto text-slate-500 text-sm leading-relaxed mb-24 italic">
            Por haber cursado y aprobado satisfactoriamente todos los módulos de formación bajo cumplimiento estricto de la Ley 594 de 2000, 
            con una calificación final de excelencia académica de 100/100.
          </p>
          
          <div className="grid grid-cols-2 gap-40 pt-16 border-t border-emerald-100">
            <div><p className="font-black text-emerald-900 uppercase text-xs">Rectoría General</p></div>
            <div><p className="font-black text-emerald-900 uppercase text-xs">Secretaría Académica</p></div>
          </div>
          <div className="mt-20 text-[9px] font-black text-slate-300 uppercase tracking-widest">Acta No: {Math.floor(Math.random()*10000)} de 2024</div>
        </div>
      </div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-[#064e3b] flex flex-col items-center justify-center text-white">
      <RefreshCw className="animate-spin text-[#ffc123] mb-6" size={60} />
      <p className="font-black uppercase tracking-[0.5em] text-[10px]">Cargando Conocimiento...</p>
    </div>
  );
}
