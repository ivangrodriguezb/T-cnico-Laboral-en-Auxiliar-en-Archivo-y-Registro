
import React, { useState, useEffect, useRef } from 'react';
import { 
  School, BookOpen, Award, CheckCircle2, ChevronRight, 
  ArrowLeft, Lock, LogOut, User, FileText, PlayCircle,
  Trophy, GraduationCap, AlertTriangle, RefreshCw, BarChart3,
  CheckCircle, XCircle, Info, Printer, Download, ShieldCheck,
  Search, UserCheck, Layout
} from 'lucide-react';
import { View, Module, UserProfile, QuizQuestion } from './types';
import { ACADEMIC_PATH } from './constants';
import { supabase } from './supabaseClient';

export default function App() {
  const [view, setView] = useState<View>(View.LANDING);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [activeModule, setActiveModule] = useState<Module | null>(null);
  const [loading, setLoading] = useState(false);

  // Intentar recuperar sesión local para persistencia rápida
  useEffect(() => {
    const savedId = localStorage.getItem('eduarchive_id');
    if (savedId) {
      loadProfile(savedId);
    }
  }, []);

  const loadProfile = async (idNum: string) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id_number', idNum)
        .maybeSingle();

      if (data) {
        setProfile(data);
        localStorage.setItem('eduarchive_id', idNum);
        setView(View.DASHBOARD);
      }
    } catch (e) {
      console.error("Error cargando perfil previo", e);
    } finally {
      setLoading(false);
    }
  };

  const handleIdentity = async (name: string, idNum: string) => {
    setLoading(true);
    try {
      // 1. Buscar si la cédula ya existe
      const { data: existing } = await supabase
        .from('profiles')
        .select('*')
        .eq('id_number', idNum)
        .maybeSingle();
      
      if (existing) {
        setProfile(existing);
      } else {
        // 2. Si no existe, crear el registro nuevo
        const newProfileData = {
          id_number: idNum,
          full_name: name,
          completed_module_ids: [],
          current_module_index: 0,
          is_certified: false
        };
        
        const { error: insertError } = await supabase
          .from('profiles')
          .insert([newProfileData]);

        if (insertError) throw insertError;
        
        setProfile({ ...newProfileData, id: idNum });
      }
      
      localStorage.setItem('eduarchive_id', idNum);
      setView(View.DASHBOARD);
    } catch (e: any) {
      alert("Error al acceder al campus: " + (e.message || "Verifica tu conexión"));
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('eduarchive_id');
    setProfile(null);
    setView(View.LANDING);
  };

  const updateProgressInDB = async (updates: Partial<UserProfile>) => {
    if (!profile) return;
    try {
      await supabase
        .from('profiles')
        .update({
          ...updates,
          last_active: new Date().toISOString()
        })
        .eq('id_number', profile.id_number);
    } catch (e) {
      console.error("Error sincronizando progreso", e);
    }
  };

  return (
    <div className="min-h-screen">
      {view !== View.LANDING && view !== View.AUTH && (
        <nav className="bg-[#064e3b] text-white p-5 sticky top-0 z-50 shadow-2xl border-b border-[#ffc123]/30 no-print">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setView(View.DASHBOARD)}>
              <div className="bg-[#ffc123] p-2 rounded-2xl group-hover:rotate-12 transition-transform shadow-lg shadow-[#ffc123]/20">
                <School className="text-[#064e3b] w-6 h-6" />
              </div>
              <span className="font-black text-2xl tracking-tighter uppercase italic">EduArchive <span className="text-[#ffc123]">Pro</span></span>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-[#ffc123] uppercase tracking-[0.3em] leading-none mb-1">Campus Abierto</p>
                <p className="text-sm font-bold opacity-90">{profile?.full_name}</p>
              </div>
              <button onClick={handleLogout} className="p-3 bg-white/10 hover:bg-[#ffc123] hover:text-[#064e3b] rounded-2xl transition-all">
                <LogOut size={22} />
              </button>
            </div>
          </div>
        </nav>
      )}

      <main>
        {view === View.LANDING && <Landing onStart={() => setView(View.AUTH)} />}
        {view === View.AUTH && <IdentityAccess onConfirm={handleIdentity} loading={loading} />}
        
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
              const isNowCertified = nextIdx >= ACADEMIC_PATH.length;
              const updated = {
                completed_module_ids: [...new Set([...profile.completed_module_ids, activeModule.id])],
                current_module_index: nextIdx,
                is_certified: isNowCertified
              };
              setProfile({ ...profile, ...updated });
              await updateProgressInDB(updated);
              setView(isNowCertified ? View.CERTIFICATE : View.DASHBOARD);
            }}
          />
        )}

        {view === View.CERTIFICATE && profile && <CertificateView profile={profile} onBack={() => setView(View.DASHBOARD)} />}
      </main>

      <footer className="bg-white py-12 px-6 border-t border-emerald-100 text-center no-print">
         <div className="flex justify-center gap-4 mb-6 opacity-20 grayscale">
            <Award size={40} /><School size={40} /><GraduationCap size={40} />
         </div>
         <p className="text-[10px] font-black text-emerald-900/40 uppercase tracking-[0.5em]">EduArchive Pro • Gestión Técnica • 2024</p>
      </footer>
    </div>
  );
}

// --- Componentes ---

function Landing({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-edu flex flex-col justify-center items-center text-white px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <School className="absolute -top-20 -left-20 w-[600px] h-[600px] rotate-12" />
        <FileText className="absolute -bottom-20 -right-20 w-[500px] h-[500px] -rotate-12" />
      </div>
      <div className="max-w-4xl text-center space-y-12 relative z-10 animate-slide-up">
        <div className="bg-[#ffc123] w-36 h-36 rounded-[3rem] flex items-center justify-center mx-auto shadow-3xl animate-float border-4 border-white/20">
          <School className="w-16 h-16 text-[#064e3b]" />
        </div>
        <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter leading-[0.85] italic">
          Técnico en <br/> <span className="text-[#ffc123]">Archivo</span>
        </h1>
        <p className="text-2xl md:text-3xl font-light text-emerald-50 max-w-2xl mx-auto leading-relaxed opacity-90">
          Formación técnica laboral sin límites. Tu progreso se guarda automáticamente con tu identificación.
        </p>
        <button 
          onClick={onStart}
          className="btn-interact bg-[#ffc123] text-[#064e3b] px-16 py-8 rounded-full font-black text-3xl pulse-btn shadow-2xl shadow-[#ffc123]/40 border-b-8 border-[#d9a41b]"
        >
          ACCEDER AL CAMPUS
        </button>
      </div>
    </div>
  );
}

function IdentityAccess({ onConfirm, loading }: { onConfirm: (n: string, i: string) => void, loading: boolean }) {
  const [name, setName] = useState('');
  const [idNum, setIdNum] = useState('');

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#f0fdf4]">
      <div className="w-full max-w-md bg-white rounded-[4rem] shadow-[0_40px_80px_-15px_rgba(6,78,59,0.25)] p-12 border-t-[16px] border-[#ffc123] animate-slide-up">
        <div className="text-center mb-10">
          <UserCheck className="mx-auto text-[#064e3b] w-12 h-12 mb-4" />
          <h2 className="text-4xl font-black text-[#064e3b] uppercase italic tracking-tighter leading-none">Identificación</h2>
          <p className="text-xs font-bold text-slate-400 mt-2 uppercase tracking-widest">Ingresa para guardar tu avance</p>
        </div>
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-emerald-800 tracking-widest ml-4">Nombre Completo</label>
            <input 
              placeholder="Ej: Carlos Alberto Ruíz"
              className="w-full p-5 bg-emerald-50/50 rounded-3xl border-2 border-transparent focus:border-[#ffc123] outline-none transition-all font-black text-lg"
              value={name} onChange={e => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-emerald-800 tracking-widest ml-4">Cédula de Identidad</label>
            <input 
              placeholder="Número sin puntos"
              className="w-full p-5 bg-emerald-50/50 rounded-3xl border-2 border-transparent focus:border-[#ffc123] outline-none transition-all font-black text-lg"
              value={idNum} onChange={e => setIdNum(e.target.value)}
            />
          </div>
          <button 
            onClick={() => name && idNum && onConfirm(name, idNum)}
            className="btn-interact w-full bg-[#064e3b] text-white py-6 rounded-3xl font-black text-2xl hover:shadow-2xl flex justify-center items-center gap-3 mt-4 shadow-xl"
            disabled={loading}
          >
            {loading ? <RefreshCw className="animate-spin" /> : 'CONTINUAR'}
          </button>
        </div>
        <p className="mt-8 text-center text-[10px] font-black text-emerald-800/30 uppercase tracking-widest">EduArchive Cloud Sync enabled</p>
      </div>
    </div>
  );
}

function Dashboard({ profile, onSelectModule }: { profile: UserProfile, onSelectModule: (m: Module) => void }) {
  const progressPercent = (profile.current_module_index / ACADEMIC_PATH.length) * 100;

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-12 animate-slide-up">
      <div className="bg-gradient-to-br from-[#064e3b] to-emerald-900 rounded-[4rem] p-12 text-white shadow-3xl flex flex-col lg:flex-row justify-between items-center gap-12 mb-20 relative overflow-hidden border-b-8 border-[#ffc123]/20">
        <div className="absolute top-0 right-0 p-10 opacity-5">
          <Layout size={400} />
        </div>
        <div className="relative z-10 w-full lg:w-2/3">
          <div className="inline-block bg-[#ffc123] text-[#064e3b] px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">Grado Técnico</div>
          <h2 className="text-6xl font-black mb-4 tracking-tighter uppercase italic leading-none">Panel de <br/> <span className="text-[#ffc123]">Carrera</span></h2>
          <p className="text-emerald-200 font-bold uppercase tracking-widest text-xs mb-10 flex items-center gap-2">
            <User size={14} /> Estudiante: {profile.full_name} | ID: {profile.id_number}
          </p>
          
          <div className="space-y-4 max-w-xl">
            <div className="flex justify-between items-end">
               <span className="text-8xl font-black text-[#ffc123] leading-none">{progressPercent.toFixed(0)}<span className="text-3xl ml-1">%</span></span>
               <span className="font-black uppercase tracking-widest text-emerald-300 text-xs mb-2">Completado</span>
            </div>
            <div className="h-5 w-full bg-white/10 rounded-full overflow-hidden border border-white/5 p-1">
               <div className="h-full bg-[#ffc123] rounded-full progress-bar-inner shadow-[0_0_20px_#ffc123]" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>
        </div>
        <div className="relative z-10 bg-white/5 backdrop-blur-2xl p-12 rounded-[3.5rem] border border-white/10 text-center min-w-[320px] shadow-2xl">
          <Trophy className="mx-auto mb-6 text-[#ffc123] animate-float" size={72} />
          <p className="font-black text-[10px] uppercase tracking-[0.4em] text-emerald-300 mb-4">Siguiente Objetivo:</p>
          <p className="text-2xl font-black leading-tight text-white uppercase italic">
            {ACADEMIC_PATH[profile.current_module_index]?.title || '¡CERTIFICADO!'}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-12">
        <h3 className="text-4xl font-black text-[#064e3b] uppercase tracking-tighter italic flex items-center gap-4">
          <BookOpen size={44} className="text-[#ffc123]" /> Módulos Académicos
        </h3>
        {profile.is_certified && (
          <button onClick={() => window.location.reload()} className="bg-emerald-600 text-white px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest flex items-center gap-3 animate-bounce shadow-xl shadow-emerald-600/30">
            <Award size={20} /> Ver Título Oficial
          </button>
        )}
      </div>
      
      <div className="grid lg:grid-cols-2 gap-12">
        {ACADEMIC_PATH.map((mod, idx) => {
          const isLocked = idx > profile.current_module_index;
          const isDone = idx < profile.current_module_index;
          const isActive = idx === profile.current_module_index;

          return (
            <div 
              key={mod.id}
              onClick={() => !isLocked && onSelectModule(mod)}
              className={`card-pro p-12 relative overflow-hidden transition-all border-4 ${
                isLocked ? 'bg-slate-100/60 border-slate-200 grayscale opacity-50' : 
                isDone ? 'bg-white border-emerald-500/40 shadow-xl' : 'bg-white border-[#ffc123] shadow-3xl shadow-[#ffc123]/15'
              } ${!isLocked && 'cursor-pointer hover:border-[#ffc123] active:scale-95'}`}
            >
              <div className="flex justify-between items-start mb-10">
                <div className={`p-6 rounded-3xl ${isLocked ? 'bg-slate-300 text-slate-500' : 'bg-[#064e3b] text-[#ffc123] shadow-lg'}`}>
                  <FileText size={36} />
                </div>
                {isLocked ? (
                  <Lock className="text-slate-300" size={28} />
                ) : isDone ? (
                  <div className="bg-emerald-500 p-3 rounded-full text-white animate-pulse"><CheckCircle2 size={24} /></div>
                ) : (
                  <div className="bg-[#ffc123] px-6 py-2 rounded-full text-[#064e3b] font-black text-xs uppercase tracking-widest animate-pulse border-2 border-white">Disponible</div>
                )}
              </div>
              <h4 className="text-4xl font-black text-[#064e3b] mb-4 uppercase italic tracking-tighter leading-none">{mod.title}</h4>
              <p className="text-slate-500 font-medium mb-12 leading-relaxed text-xl">{mod.description}</p>
              
              <div className="flex items-center gap-6 pt-10 border-t-2 border-emerald-50/50">
                <div className="flex-grow">
                   <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-3">Progreso de estudio</p>
                   <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden p-0.5">
                      <div className={`h-full rounded-full ${isDone ? 'bg-emerald-500' : isActive ? 'bg-[#ffc123]' : 'bg-slate-300'}`} style={{ width: isDone ? '100%' : isActive ? '5%' : '0' }}></div>
                   </div>
                </div>
                {!isLocked && (
                  <div className="bg-emerald-50 p-4 rounded-2xl text-[#064e3b] group-hover:bg-[#ffc123] transition-colors">
                    <ChevronRight size={28} />
                  </div>
                )}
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
    <div className="max-w-7xl mx-auto p-6 md:py-24">
      <button onClick={onBack} className="flex items-center gap-3 text-[#064e3b] font-black mb-12 hover:translate-x-[-8px] transition-transform uppercase text-sm tracking-[0.3em] group">
        <ArrowLeft className="group-hover:text-[#ffc123] transition-colors" /> Salir al Tablero
      </button>

      <div className="bg-white rounded-[5rem] shadow-[0_60px_100px_-20px_rgba(6,78,59,0.3)] overflow-hidden border-4 border-[#ffc123]/20 flex flex-col lg:flex-row min-h-[900px]">
        {/* Nav Sidebar */}
        <div className="lg:w-1/3 bg-[#064e3b] p-16 text-white border-r-4 border-[#ffc123]/10">
          <div className="mb-16">
            <h3 className="text-6xl font-black uppercase italic leading-[0.85] tracking-tighter mb-6 text-[#ffc123]">{module.title}</h3>
            <p className="text-xl text-emerald-100/70 font-medium leading-relaxed italic">{module.description}</p>
          </div>
          
          <div className="space-y-6">
            <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.6em] mb-6">Contenido del Curso</p>
            {module.subModules.map((sub, i) => (
              <div 
                key={sub.id}
                onClick={() => i <= activeSub && setActiveSub(i)}
                className={`group p-8 rounded-[2.5rem] font-black text-xl cursor-pointer transition-all border-4 flex items-center gap-6 ${
                  i === activeSub ? 'bg-[#ffc123] text-[#064e3b] border-white shadow-2xl scale-105' : 
                  i < activeSub ? 'bg-white/5 text-emerald-100 border-white/5 hover:bg-white/10' : 'text-white/10 border-white/5 cursor-not-allowed grayscale'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-2xl border-2 ${i === activeSub ? 'bg-[#064e3b] text-white border-[#064e3b]' : 'bg-white/10 text-white/40 border-white/10'}`}>
                  {i + 1}
                </div>
                <span className="flex-grow leading-tight uppercase tracking-tighter">{sub.title}</span>
                {i < activeSub && <CheckCircle className="text-emerald-400 animate-pulse" size={28} />}
              </div>
            ))}
          </div>

          <div className="mt-24 p-10 bg-[#ffc123]/5 rounded-[3rem] border-2 border-[#ffc123]/20 text-center">
             <Info className="mx-auto text-[#ffc123] mb-4" size={32} />
             <p className="text-sm text-emerald-100/80 font-bold uppercase tracking-widest italic">Recuerda: <br/> El examen requiere el 100%.</p>
          </div>
        </div>

        {/* Reader Content */}
        <div className="lg:w-2/3 p-12 md:p-24 space-y-16 overflow-y-auto max-h-[1000px] scrollbar-hide" ref={contentRef}>
          <div className="space-y-12 animate-slide-up">
            <h2 className="text-6xl font-black text-[#064e3b] leading-[0.9] tracking-tighter uppercase italic">{module.subModules[activeSub].title}</h2>
            
            {module.subModules[activeSub].imageUrl && (
              <div className="relative group overflow-hidden rounded-[4rem] shadow-3xl border-8 border-emerald-50">
                <img src={module.subModules[activeSub].imageUrl} className="w-full h-[500px] object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#064e3b]/50 via-transparent to-transparent"></div>
              </div>
            )}

            <div className="text-2xl text-slate-800 leading-relaxed font-medium whitespace-pre-wrap p-12 bg-[#f0fdf4] rounded-[4rem] border-2 border-emerald-100/50 shadow-inner relative">
              <div className="absolute -top-6 -left-6 bg-[#064e3b] p-4 rounded-3xl text-[#ffc123] shadow-lg">
                <BookOpen size={24} />
              </div>
              {module.subModules[activeSub].content}
            </div>
          </div>

          <div className="pt-20 border-t-4 border-emerald-50/50 flex flex-col items-center">
            {isLast ? (
              <button 
                onClick={onQuiz}
                className="btn-interact w-full bg-[#ffc123] text-[#064e3b] py-10 rounded-[3rem] font-black text-4xl hover:bg-[#064e3b] hover:text-white transition-all shadow-3xl shadow-[#ffc123]/40 flex items-center justify-center gap-6 pulse-btn uppercase tracking-tighter"
              >
                <BarChart3 size={44} /> EVALUACIÓN DE MÓDULO
              </button>
            ) : (
              <button 
                onClick={() => setActiveSub(activeSub + 1)}
                className="btn-interact w-full bg-[#064e3b] text-white py-8 rounded-[3rem] font-black text-2xl hover:bg-[#065f46] transition-all flex items-center justify-center gap-4 shadow-2xl uppercase"
              >
                SIGUIENTE LECCIÓN <ChevronRight size={32} />
              </button>
            )}
            <p className="mt-8 text-slate-400 font-bold uppercase tracking-widest text-[10px]">Progreso de Lectura Obligatorio</p>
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
      <div className="min-h-screen flex items-center justify-center p-8 bg-[#f0fdf4]">
        <div className="w-full max-w-2xl bg-white p-20 rounded-[5rem] shadow-4xl text-center border-t-[24px] border-[#ffc123] animate-slide-up">
          {isPass ? (
            <>
              <div className="bg-[#ffc123] w-36 h-36 rounded-full flex items-center justify-center mx-auto mb-12 shadow-3xl animate-float border-8 border-white">
                <Trophy className="text-[#064e3b] w-20 h-20" />
              </div>
              <h2 className="text-7xl font-black text-[#064e3b] mb-6 uppercase italic tracking-tighter">PERFECTO</h2>
              <p className="text-3xl text-slate-500 mb-16 font-medium leading-tight italic">Calificación 100/100. <br/> Has superado los estándares académicos del módulo.</p>
              <button onClick={onPass} className="btn-interact bg-[#064e3b] text-white px-20 py-8 rounded-full font-black text-3xl shadow-3xl shadow-emerald-900/30 uppercase tracking-tighter">
                FINALIZAR MÓDULO
              </button>
            </>
          ) : (
            <>
              <div className="bg-red-100 w-36 h-36 rounded-full flex items-center justify-center mx-auto mb-12 shadow-2xl border-8 border-white animate-pulse">
                <XCircle className="text-red-600 w-20 h-20" />
              </div>
              <h2 className="text-6xl font-black text-[#064e3b] mb-6 uppercase italic tracking-tighter">NO APROBADO</h2>
              <p className="text-2xl text-slate-500 mb-12">Puntaje: {score} de {module.quiz.length}. <br/> Se requiere el 100% para validar el conocimiento técnico.</p>
              <div className="p-12 bg-red-50 rounded-[4rem] border-4 border-red-100/50 mb-16 text-left space-y-6">
                <p className="text-red-900 font-black uppercase tracking-[0.4em] text-xs flex items-center gap-3">
                  <AlertTriangle size={20} /> Informe de Fallo
                </p>
                <p className="text-red-800 text-xl font-medium leading-relaxed italic">La archivística exige precisión absoluta. Debes repasar la legislación y los procesos técnicos antes de reintentar.</p>
              </div>
              <button onClick={onFail} className="btn-interact bg-red-600 text-white px-16 py-7 rounded-full font-black text-2xl hover:bg-red-700 transition-all uppercase shadow-2xl">
                REINTENTAR ESTUDIO
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0fdf4] flex items-center justify-center py-24 px-8">
      <div className="w-full max-w-4xl bg-white rounded-[5rem] p-20 shadow-4xl border-4 border-emerald-50">
        <div className="flex justify-between items-center mb-20">
          <div className="flex items-center gap-4 text-[#064e3b] font-black tracking-[0.3em] text-xs uppercase bg-[#ffc123]/10 px-8 py-4 rounded-full border-2 border-[#ffc123]/20">
            <ShieldCheck size={22} className="text-[#064e3b]" /> Examen Técnico
          </div>
          <span className="bg-[#064e3b] text-[#ffc123] px-8 py-4 rounded-full text-sm font-black shadow-2xl border-2 border-white animate-pulse italic">CUESTIÓN {current + 1} / {module.quiz.length}</span>
        </div>
        
        <div className="space-y-16">
          <h3 className="text-5xl font-black text-[#064e3b] leading-[0.9] tracking-tighter uppercase italic animate-slide-up">{module.quiz[current].question}</h3>
          <div className="grid gap-6">
            {module.quiz[current].options.map((opt, i) => (
              <button 
                key={i}
                onClick={() => handleSelect(i)}
                className="btn-interact w-full text-left p-10 rounded-[3rem] bg-emerald-50/30 hover:bg-[#ffc123] hover:text-[#064e3b] border-4 border-emerald-100/50 hover:border-white transition-all font-black text-2xl group relative overflow-hidden active:scale-95"
              >
                <div className="relative z-10 flex items-center gap-8">
                  <div className="w-14 h-14 rounded-2xl bg-white/50 border-2 border-emerald-200 flex items-center justify-center text-xl font-black group-hover:bg-[#064e3b] group-hover:text-white group-hover:border-none transition-all shadow-inner">
                    {String.fromCharCode(65 + i)}
                  </div>
                  <span className="flex-grow">{opt}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-20 h-4 w-full bg-slate-100 rounded-full overflow-hidden p-1">
          <div className="h-full bg-emerald-500 rounded-full progress-bar-inner shadow-[0_0_20px_rgba(16,185,129,0.6)]" style={{ width: `${((current + 1) / module.quiz.length) * 100}%` }}></div>
        </div>
      </div>
    </div>
  );
}

function CertificateView({ profile, onBack }: { profile: UserProfile, onBack: () => void }) {
  return (
    <div className="max-w-7xl mx-auto py-24 px-8 animate-slide-up">
      <div className="no-print mb-20 text-center space-y-8">
        <h2 className="text-7xl font-black text-[#064e3b] uppercase italic tracking-tighter leading-none">¡TÉCNICO PROFESIONAL!</h2>
        <p className="text-3xl text-slate-500 font-medium max-w-3xl mx-auto leading-relaxed italic">Tu esfuerzo ha sido recompensado. Has completado el programa con honores.</p>
        <div className="flex flex-wrap justify-center gap-8 pt-8">
          <button onClick={() => window.print()} className="btn-interact bg-[#064e3b] text-white px-16 py-8 rounded-full font-black flex items-center gap-4 hover:shadow-4xl shadow-emerald-900/30 text-2xl border-b-8 border-emerald-950">
            <Printer size={32} /> IMPRIMIR MI TÍTULO
          </button>
          <button onClick={onBack} className="btn-interact bg-white text-[#064e3b] border-4 border-[#064e3b] px-12 py-6 rounded-full font-black text-2xl hover:bg-emerald-50 transition-colors">
             REGRESAR AL CAMPUS
          </button>
        </div>
      </div>

      <div className="certificate-body bg-white p-32 shadow-[0_100px_150px_-30px_rgba(6,78,59,0.4)] border-[45px] border-emerald-900/5 relative overflow-hidden print:shadow-none print:border-[20px]">
        {/* Decoraciones de Certificado */}
        <div className="absolute top-0 right-0 p-16 opacity-[0.04] rotate-12">
           <School size={900} />
        </div>
        <div className="absolute top-0 left-0 w-60 h-60 border-l-[12px] border-t-[12px] border-[#ffc123] m-16"></div>
        <div className="absolute bottom-0 right-0 w-60 h-60 border-r-[12px] border-b-[12px] border-[#ffc123] m-16"></div>

        <div className="text-center relative z-10">
          <div className="bg-[#064e3b] w-40 h-40 rounded-[2.5rem] flex items-center justify-center mx-auto mb-16 shadow-4xl border-8 border-white animate-float">
            <School className="text-[#ffc123] w-20 h-20" />
          </div>
          
          <h2 className="text-emerald-900 font-black tracking-[1em] uppercase text-sm mb-12 leading-none">República de Colombia • Institución Técnica EduArchive Pro</h2>
          
          <div className="h-1 bg-emerald-100 w-60 mx-auto mb-20 rounded-full"></div>
          
          <h3 className="text-slate-400 font-serif italic text-5xl mb-10">Por cuanto se certifica que el estudiante ha aprobado la excelencia:</h3>
          
          <h1 className="text-8xl md:text-[10rem] font-black text-emerald-900 uppercase italic mb-20 tracking-tighter leading-none shadow-emerald-900/5 drop-shadow-2xl">AUXILIAR EN ARCHIVO</h1>
          
          <p className="text-4xl text-slate-400 italic font-serif mb-8">Otorga el presente Diploma a:</p>
          
          <div className="relative inline-block px-32 pb-6 mb-8 border-b-8 border-[#ffc123]">
             <p className="text-8xl font-black text-slate-900 uppercase tracking-tighter italic">{profile.full_name}</p>
          </div>
          
          <p className="text-slate-400 font-black tracking-[0.6em] uppercase text-2xl mb-24">IDENTIFICACIÓN NO. {profile.id_number}</p>
          
          <div className="max-w-5xl mx-auto text-slate-500 text-2xl leading-relaxed mb-40 italic font-medium px-12">
            Tras haber superado con una calificación media de 100/100 todos los requerimientos técnicos y legales exigidos por la institución, 
            en concordancia con la **Ley General de Archivos 594 de 2000**, demostrando capacidad profesional para la gestión de fondos documentales nacionales.
          </div>
          
          <div className="grid grid-cols-2 gap-64 pt-24 border-t-4 border-emerald-50 relative">
            <div className="space-y-6">
              <div className="h-0.5 bg-slate-300 w-full mb-8"></div>
              <p className="font-black text-emerald-900 uppercase text-sm tracking-[0.3em]">RECCIÓN ACADÉMICA</p>
              <p className="text-xs text-slate-400 font-bold">Res. Educación Nacional No. 2024-X-033</p>
            </div>
            <div className="space-y-6">
              <div className="h-0.5 bg-slate-300 w-full mb-8"></div>
              <p className="font-black text-emerald-900 uppercase text-sm tracking-[0.3em]">SECRETARÍA GENERAL</p>
              <div className="flex justify-center gap-3">
                 <ShieldCheck className="text-emerald-600" size={20} />
                 <p className="text-xs text-slate-400 font-black uppercase tracking-widest">Sello de Autenticidad Digital</p>
              </div>
            </div>
          </div>

          <div className="mt-32 flex justify-between items-end">
            <div className="text-xs font-black text-slate-300 uppercase tracking-[0.5em]">Folio No: {profile.id_number.substring(0,4)}-{Math.floor(Math.random()*9000)+1000}</div>
            <div className="bg-emerald-50 p-10 rounded-[3rem] border-4 border-emerald-100/50 grayscale opacity-40 hover:grayscale-0 transition-all cursor-help">
               <Award size={64} className="text-[#064e3b]" />
            </div>
            <div className="text-xs font-black text-slate-300 uppercase tracking-[0.5em]">BOGOTÁ D.C. - COLOMBIA</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-[#064e3b] flex flex-col items-center justify-center text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-edu opacity-30"></div>
      <div className="relative z-10 text-center space-y-12">
        <div className="relative">
           <div className="w-44 h-44 border-[12px] border-emerald-400/10 border-t-[#ffc123] rounded-full animate-spin"></div>
           <School className="absolute inset-0 m-auto text-[#ffc123] animate-pulse" size={64} />
        </div>
        <div>
           <p className="font-black uppercase tracking-[1.5em] text-xl mb-4 animate-pulse text-[#ffc123] italic">EduArchive Pro</p>
           <p className="font-bold text-emerald-300 uppercase tracking-[0.4em] text-[10px] opacity-80">Sincronizando Archivo Central...</p>
        </div>
      </div>
    </div>
  );
}
