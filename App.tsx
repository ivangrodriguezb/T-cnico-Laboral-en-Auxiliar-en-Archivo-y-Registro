
import React, { useState, useEffect } from 'react';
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
  XCircle
} from 'lucide-react';
import { View, Module, UserProfile } from './types';
import { ACADEMIC_PATH, EVALUATION_QUESTIONS } from './constants';
import { getTutorExplanation } from './geminiService';
import { supabase } from './supabaseClient';

// --- Componente de Autenticación Ultra-Simplificado ---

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
          email, 
          password,
          options: { data: { full_name: fullName, id_number: idNumber } }
        });
        if (signUpError) throw signUpError;
        if (data.user) {
          await supabase.from('profiles').upsert({ 
            id: data.user.id, 
            full_name: fullName, 
            id_number: idNumber,
            completed_modules: [],
            exam_passed: false,
            exam_score: 0
          });
          onAuthSuccess(data.user);
        }
      }
    } catch (err: any) {
      setError(err.message === "Invalid login credentials" ? "Correo o clave incorrectos" : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#0f172a]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-yellow-400/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-[2.5rem] shadow-2xl overflow-hidden p-10 border border-white/20 relative z-10">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-blue-900 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-900/20 rotate-3 group hover:rotate-0 transition-transform duration-500">
            <School className="text-yellow-400 w-12 h-12" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">EduArchive</h2>
          <p className="text-blue-600 text-xs font-black uppercase tracking-[0.2em] mt-1">Campus Lasallista</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {!isLogin && (
            <>
              <div className="relative group">
                <User className="absolute left-4 top-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                <input 
                  type="text" required placeholder="Nombre Completo"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-blue-500 focus:bg-white outline-none transition-all font-semibold text-slate-800"
                  value={fullName} onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              <div className="relative group">
                <FileText className="absolute left-4 top-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                <input 
                  type="text" required placeholder="Cédula de Identidad"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-blue-500 focus:bg-white outline-none transition-all font-semibold text-slate-800"
                  value={idNumber} onChange={(e) => setIdNumber(e.target.value)}
                />
              </div>
            </>
          )}
          <div className="relative group">
            <Mail className="absolute left-4 top-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input 
              type="email" required placeholder="Tu correo"
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-blue-500 focus:bg-white outline-none transition-all font-semibold text-slate-800"
              value={email} onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="relative group">
            <Lock className="absolute left-4 top-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input 
              type="password" required placeholder="Tu clave"
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-blue-500 focus:bg-white outline-none transition-all font-semibold text-slate-800"
              value={password} onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-bold border border-red-100 animate-shake">{error}</div>}

          <button 
            disabled={loading}
            className="w-full bg-blue-900 hover:bg-blue-800 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-blue-900/20 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 text-lg uppercase"
          >
            {loading ? <RefreshCcw className="animate-spin" /> : (isLogin ? 'Entrar Ahora' : 'Crear mi Cuenta')}
          </button>
        </form>

        <button 
          onClick={() => { setIsLogin(!isLogin); setError(''); }}
          className="w-full text-center mt-8 text-sm text-slate-500 font-bold uppercase tracking-widest hover:text-blue-600 transition-colors"
        >
          {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya eres alumno? Ingresa'}
        </button>
      </div>
    </div>
  );
};

// --- Header Moderno ---

const Header: React.FC<{ onViewChange: (v: View) => void, onLogout: () => void, user: any, profile: UserProfile | null }> = ({ onViewChange, onLogout, user, profile }) => (
  <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 no-print border-b border-slate-100">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onViewChange(View.LANDING)}>
        <div className="bg-blue-900 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-blue-900/10">
          <School className="w-6 h-6 text-yellow-400" />
        </div>
        <div>
          <span className="font-black text-xl text-slate-900 tracking-tight block leading-none">EduArchive</span>
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Lasallista</span>
        </div>
      </div>
      <nav className="flex gap-4 items-center">
        {user && (
          <>
            <div className="hidden md:block text-right mr-4 border-r pr-4 border-slate-100">
              <p className="text-xs font-black text-slate-900 uppercase">{profile?.full_name}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estudiante Técnico</p>
            </div>
            <button onClick={() => onViewChange(View.DASHBOARD)} className="p-3 hover:bg-slate-50 rounded-2xl text-slate-600 transition-all flex items-center gap-2 font-bold text-sm">
              <LayoutDashboard size={20} /> <span className="hidden sm:inline">Panel</span>
            </button>
            <button onClick={onLogout} className="p-3 hover:bg-red-50 text-red-500 rounded-2xl transition-all flex items-center gap-2 font-bold text-sm">
              <LogOut size={20} /> <span className="hidden sm:inline">Salir</span>
            </button>
          </>
        )}
      </nav>
    </div>
  </header>
);

// --- Landing Page Atractiva ---

const LandingPage: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <div className="min-h-[calc(100vh-5rem)] flex flex-col bg-white overflow-hidden">
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(59,130,246,0.1),transparent)] pointer-events-none"></div>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
        <div className="text-left animate-in fade-in slide-in-from-left duration-700">
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 text-yellow-700 px-4 py-2 rounded-full text-xs font-black mb-8 uppercase tracking-widest border border-yellow-400/30">
            <ShieldCheck size={14} /> Título con Validez Nacional
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] text-slate-900 uppercase tracking-tighter">
            Técnico en <br/>
            <span className="text-blue-900">Archivo</span> y <br/>
            <span className="text-blue-600 underline decoration-yellow-400 underline-offset-8">Registro</span>
          </h1>
          <p className="text-xl text-slate-500 mb-12 max-w-lg leading-relaxed font-medium">
            Formación profesional integral basada en la normativa del AGN. Estudia a tu ritmo con nuestra IA personalizada y certifícate hoy mismo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={onStart} className="bg-blue-900 text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-blue-800 transition-all shadow-2xl shadow-blue-900/30 flex items-center justify-center gap-3 group">
              INICIAR CAMPUS <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="mt-12 flex items-center gap-8 border-t border-slate-100 pt-8">
            <div>
              <p className="text-2xl font-black text-slate-900">3 Semestres</p>
              <p className="text-xs font-bold text-slate-400 uppercase">Ciclo Técnico</p>
            </div>
            <div className="w-px h-10 bg-slate-100"></div>
            <div>
              <p className="text-2xl font-black text-slate-900">7 Módulos</p>
              <p className="text-xs font-bold text-slate-400 uppercase">Contenido Completo</p>
            </div>
          </div>
        </div>
        <div className="relative animate-in fade-in slide-in-from-right duration-1000 hidden lg:block">
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-8 border-white">
            <img src="https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=800" className="w-full h-auto" alt="Archivo" />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-yellow-400 p-8 rounded-[2.5rem] shadow-2xl rotate-[-4deg] z-20">
            <div className="flex items-center gap-4">
              <div className="bg-white/30 p-3 rounded-2xl"><Award size={32} className="text-blue-900" /></div>
              <div>
                <p className="font-black text-blue-900 leading-none">CERTIFICADO</p>
                <p className="text-[10px] font-black text-blue-900/60 uppercase">Oficial 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

// --- Dashboard Estudiantil ---

const Dashboard: React.FC<{ profile: UserProfile, onSelectModule: (m: Module) => void, onStartExam: () => void, onViewCert: () => void }> = ({ profile, onSelectModule, onStartExam, onViewCert }) => {
  const isExamReady = profile.completed_modules.length >= 4;
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none group-hover:scale-110 transition-transform">
              <School size={200} />
            </div>
            <div className="relative z-10">
              <p className="text-blue-600 text-xs font-black uppercase tracking-[0.3em] mb-2">Bienvenido de nuevo</p>
              <h1 className="text-4xl font-black text-slate-900 leading-none mb-4">{profile.full_name}</h1>
              <div className="flex items-center gap-2 bg-slate-100 px-4 py-1.5 rounded-full w-fit">
                <ShieldCheck size={14} className="text-blue-600" />
                <span className="text-[10px] font-black text-slate-500 uppercase">Documento: {profile.id_number}</span>
              </div>
            </div>
            <div className="flex gap-4 relative z-10">
              <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 text-center min-w-[120px]">
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Progreso</p>
                <p className="text-3xl font-black text-blue-900 leading-none">{(profile.completed_modules.length / ACADEMIC_PATH.length * 100).toFixed(0)}%</p>
              </div>
              <div className="bg-green-50 p-6 rounded-3xl border border-green-100 text-center min-w-[120px]">
                <p className="text-[10px] font-black text-green-400 uppercase tracking-widest mb-1">Calificación</p>
                <p className="text-3xl font-black text-green-900 leading-none">{profile.exam_score || '--'}</p>
              </div>
            </div>
          </div>

          <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest px-4">Currículo Académico</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {ACADEMIC_PATH.map(module => (
              <div 
                key={module.id} 
                onClick={() => onSelectModule(module)} 
                className="group bg-white p-8 rounded-[2.5rem] border border-slate-100 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-900/5 cursor-pointer transition-all flex flex-col"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="p-4 bg-blue-50 rounded-2xl group-hover:bg-blue-900 group-hover:text-white transition-all shadow-inner">
                    <BookOpen size={28} />
                  </div>
                  {profile.completed_modules.includes(module.id) ? (
                    <div className="bg-green-500 text-white p-2 rounded-full shadow-lg shadow-green-500/20"><CheckCircle size={20} /></div>
                  ) : (
                    <div className="bg-slate-50 text-slate-300 p-2 rounded-full border border-slate-100"><CheckCircle size={20} /></div>
                  )}
                </div>
                <h3 className="font-black text-xl text-slate-800 mb-2 group-hover:text-blue-900 transition-colors leading-tight">{module.title}</h3>
                <p className="text-sm text-slate-400 mb-8 flex-grow leading-relaxed font-medium">{module.description}</p>
                <div className="pt-4 border-t border-slate-50 text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center justify-between">
                  <span>Semestre {module.semester} • Ciclo {module.ciclo}</span>
                  <div className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">Estudiar <ChevronRight size={14} /></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-blue-900 text-white p-10 rounded-[3rem] shadow-2xl shadow-blue-900/40 relative overflow-hidden group">
            <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl group-hover:bg-yellow-400/30 transition-all"></div>
            <div className="relative z-10">
              <div className="bg-white/10 p-4 rounded-2xl w-fit mb-8 backdrop-blur-md">
                <GraduationCap size={40} className="text-yellow-400" />
              </div>
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter">Tu Titulación</h3>
              <p className="text-blue-200 text-sm mb-10 leading-relaxed font-medium italic">
                {isExamReady 
                  ? "¡Felicidades! Has cumplido la carga académica mínima para presentar el examen de grado."
                  : `Completa ${4 - profile.completed_modules.length} módulos más para habilitar tu evaluación final.`}
              </p>
              {profile.exam_passed ? (
                <button 
                  onClick={onViewCert} 
                  className="w-full bg-yellow-400 text-blue-900 font-black py-5 rounded-2xl shadow-xl shadow-yellow-400/20 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
                >
                  <Download size={20} /> VER MI DIPLOMA
                </button>
              ) : isExamReady ? (
                <button 
                  onClick={onStartExam} 
                  className="w-full bg-white text-blue-900 font-black py-5 rounded-2xl shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
                >
                  PRESENTAR EXAMEN
                </button>
              ) : (
                <div className="w-full bg-white/5 border border-white/10 text-white/40 font-black py-5 rounded-2xl text-center text-xs uppercase tracking-widest">
                  Examen Bloqueado
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h4 className="font-black text-slate-800 mb-6 uppercase tracking-widest text-[10px] flex items-center gap-2">
              <FileText size={16} className="text-blue-600" /> Recursos de Apoyo
            </h4>
            <div className="space-y-4">
              {['Guía AGN Foliación', 'Ley 594 Resumen', 'Modelo TRD 2024'].map((res, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 cursor-pointer transition-all border border-transparent hover:border-blue-100 group">
                  <span className="text-xs font-black text-slate-500 group-hover:text-blue-900">{res}</span>
                  <Download size={14} className="text-slate-300 group-hover:text-blue-600" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Evaluación Técnica ---

const EvaluationView: React.FC<{ onFinish: (score: number) => void }> = ({ onFinish }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResult, setShowResult] = useState(false);
  const question = EVALUATION_QUESTIONS[currentIdx];

  const handleSelect = (idx: number) => {
    setAnswers(prev => ({ ...prev, [question.id]: idx }));
  };

  const next = () => {
    if (currentIdx < EVALUATION_QUESTIONS.length - 1) {
      setCurrentIdx(c => c + 1);
    } else {
      const score = EVALUATION_QUESTIONS.reduce((acc, q) => acc + (answers[q.id] === q.correctAnswer ? 1 : 0), 0);
      const percentage = (score / EVALUATION_QUESTIONS.length) * 100;
      onFinish(percentage);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="bg-white rounded-[3.5rem] shadow-2xl p-12 md:p-16 border border-slate-100 relative overflow-hidden">
        <div className="mb-12">
          <div className="flex justify-between items-center mb-8">
            <span className="text-xs font-black text-blue-600 uppercase tracking-[0.3em]">Examen de Suficiencia</span>
            <span className="text-sm font-black text-slate-400">{currentIdx + 1} de {EVALUATION_QUESTIONS.length}</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-12">
            <div 
              className="bg-blue-600 h-full transition-all duration-500 ease-out" 
              style={{ width: `${((currentIdx + 1) / EVALUATION_QUESTIONS.length) * 100}%` }}
            ></div>
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-12 leading-tight">{question.text}</h2>
          <div className="space-y-4">
            {question.options.map((opt, i) => (
              <button 
                key={i} 
                onClick={() => handleSelect(i)} 
                className={`w-full text-left p-6 rounded-2xl border-2 transition-all font-bold text-lg flex items-center justify-between group ${
                  answers[question.id] === i 
                    ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-lg shadow-blue-900/5' 
                    : 'border-slate-50 bg-slate-50/50 hover:border-blue-200 text-slate-600 hover:bg-white'
                }`}
              >
                <span>{opt}</span>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  answers[question.id] === i ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-200'
                }`}>
                  {answers[question.id] === i && <CheckCircle size={14} />}
                </div>
              </button>
            ))}
          </div>
        </div>
        <button 
          disabled={answers[question.id] === undefined} 
          onClick={next} 
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-6 rounded-3xl disabled:opacity-30 transition-all flex items-center justify-center gap-2 text-xl"
        >
          {currentIdx === EVALUATION_QUESTIONS.length - 1 ? 'FINALIZAR EXAMEN' : 'SIGUIENTE PREGUNTA'} <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

// --- Módulo de Aprendizaje ---

const LearningView: React.FC<{ module: Module, onComplete: () => void, onBack: () => void }> = ({ module, onComplete, onBack }) => {
  const [explanation, setExplanation] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const text = await getTutorExplanation(module.title);
      setExplanation(text || '');
      setLoading(false);
    };
    load();
  }, [module.title]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 mb-8 font-black uppercase text-xs tracking-widest transition-colors">
        <ArrowLeft size={16} /> Volver al Tablero
      </button>
      <div className="bg-white rounded-[3.5rem] shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-blue-900 p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10 rotate-12 pointer-events-none">
            <BookOpen size={300} />
          </div>
          <div className="relative z-10">
            <span className="text-yellow-400 text-xs font-black uppercase tracking-[0.4em] mb-4 block">Unidad de Formación Técnico Académica</span>
            <h1 className="text-5xl font-black mb-6 uppercase tracking-tighter leading-none">{module.title}</h1>
            <p className="text-blue-200 text-xl font-medium max-w-2xl leading-relaxed">{module.description}</p>
          </div>
        </div>
        <div className="p-16 grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <BrainCircuit className="text-blue-600" /> Explicación del Tutor IA
              </h3>
              {loading ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-4 bg-slate-100 rounded-full w-3/4"></div>
                  <div className="h-4 bg-slate-100 rounded-full w-full"></div>
                  <div className="h-4 bg-slate-100 rounded-full w-5/6"></div>
                  <div className="h-4 bg-slate-100 rounded-full w-2/3"></div>
                </div>
              ) : (
                <div className="prose prose-blue prose-lg max-w-none text-slate-600 leading-relaxed font-medium whitespace-pre-wrap">
                  {explanation}
                </div>
              )}
            </div>
          </div>
          <div className="space-y-8">
            <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Competencias a Desarrollar</h4>
              <ul className="space-y-4">
                {module.content.map((c, i) => (
                  <li key={i} className="flex gap-3 text-sm font-bold text-slate-700">
                    <CheckCircle2 size={18} className="shrink-0 text-blue-600" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button 
              onClick={onComplete} 
              className="w-full bg-blue-900 text-white font-black py-6 rounded-[2rem] shadow-xl shadow-blue-900/10 hover:bg-blue-800 transition-all flex items-center justify-center gap-2 text-lg uppercase"
            >
              Completar Módulo <CheckCircle2 size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Certificado de Grado ---

const CertificateView: React.FC<{ progress: any, onReset: () => void }> = ({ progress, onReset }) => (
  <div className="max-w-5xl mx-auto px-6 py-16">
    <div className="flex justify-between items-center mb-12 no-print">
      <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">📜 Certificación Oficial</h1>
      <div className="flex gap-4">
        <button onClick={() => window.print()} className="bg-blue-900 text-white px-8 py-4 rounded-2xl font-black shadow-xl flex items-center gap-2 hover:bg-blue-800 transition-all"><Printer size={20} /> Imprimir Título</button>
        <button onClick={onReset} className="bg-slate-100 text-slate-500 px-8 py-4 rounded-2xl font-black hover:bg-slate-200 transition-all">Regresar</button>
      </div>
    </div>
    
    <div className="bg-white p-20 shadow-[0_30px_60px_-12px_rgba(0,0,0,0.15)] rounded-sm border-[20px] border-blue-900/5 text-center relative overflow-hidden print:shadow-none print:border-[10px]">
      <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none rotate-12">
        <School size={400} />
      </div>
      <School className="w-24 h-24 text-blue-900 mx-auto mb-10" />
      <h2 className="text-blue-900 font-black tracking-[0.5em] uppercase text-xs mb-4">República de Colombia • Institución Lasallista</h2>
      <div className="h-px bg-slate-100 w-32 mx-auto mb-10"></div>
      <h3 className="text-slate-400 font-serif italic text-2xl mb-4">Se otorga el presente título de:</h3>
      <h1 className="text-5xl md:text-7xl font-black text-blue-900 uppercase mb-12 tracking-tighter leading-none">Técnico Laboral <br/> en Archivo</h1>
      <p className="text-xl text-slate-400 font-serif italic mb-2 text-2xl">A favor de:</p>
      <p className="text-6xl font-serif font-black text-slate-900 mb-2 border-b-2 border-slate-100 inline-block pb-2 px-10">{progress.userName}</p>
      <p className="text-slate-400 font-black tracking-[0.3em] uppercase text-sm mb-16">Cédula No. {progress.idNumber}</p>
      <p className="max-w-3xl mx-auto text-slate-500 text-sm leading-relaxed font-medium mb-20 px-10">Habiendo cumplido con todos los requisitos académicos, legales y técnicos establecidos en el currículo institucional y bajo la normativa vigente del Archivo General de la Nación (Ley 594 de 2000).</p>
      <div className="grid grid-cols-2 gap-32 pt-16 max-w-4xl mx-auto border-t border-slate-100">
        <div>
          <div className="h-px bg-slate-300 mb-4"></div>
          <p className="font-black text-slate-900 uppercase text-xs">Rectoría General</p>
          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">Institución Educativa Lasallista</p>
        </div>
        <div>
          <div className="h-px bg-slate-300 mb-4"></div>
          <p className="font-black text-slate-900 uppercase text-xs">Registro y Control</p>
          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">Secretaría Académica</p>
        </div>
      </div>
      <div className="mt-16 inline-block bg-slate-50 px-6 py-2 rounded-full border border-slate-100">
        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Acta de Grado No: {Math.floor(Math.random() * 9000) + 1000} • 2024</p>
      </div>
    </div>
  </div>
);

// --- Componente Principal ---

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
        const { data: session } = await supabase.auth.getSession();
        const meta = session.session?.user.user_metadata;
        const newP = { 
          id: userId, 
          full_name: meta?.full_name || 'Estudiante', 
          id_number: meta?.id_number || 'N/A', 
          completed_modules: [], 
          exam_passed: false, 
          exam_score: 0 
        };
        await supabase.from('profiles').upsert(newP);
        setProfile(newP as UserProfile);
      }
    } catch (e) { console.error(e); }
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
    if (!user) return;
    const { data, error } = await supabase.from('profiles').update(updates).eq('id', user.id).select().single();
    if (!error && data) setProfile(data);
  };

  if (loading) return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center text-white">
      <RefreshCcw className="animate-spin text-blue-500 mb-6" size={48} />
      <p className="font-black uppercase tracking-[0.5em] text-xs">Cargando Campus Virtual</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-blue-600 selection:text-white">
      <Header onViewChange={setCurrentView} onLogout={handleLogout} user={user} profile={profile} />
      <main className="animate-in fade-in duration-500">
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
          <LearningView 
            module={selectedModule} 
            onComplete={async () => {
              const newMods = [...new Set([...profile.completed_modules, selectedModule.id])];
              await updateProfile({ completed_modules: newMods });
              setCurrentView(View.DASHBOARD);
              setSelectedModule(null);
            }} 
            onBack={() => { setCurrentView(View.DASHBOARD); setSelectedModule(null); }} 
          />
        )}
        {currentView === View.EVALUATION && (
          <EvaluationView onFinish={async (score) => {
            const passed = score >= 80;
            await updateProfile({ exam_passed: passed, exam_score: Math.round(score) });
            if (passed) setCurrentView(View.CERTIFICATE);
            else {
              alert(`Puntaje: ${Math.round(score)}%. Necesitas mínimo 80%. ¡Sigue estudiando!`);
              setCurrentView(View.DASHBOARD);
            }
          }} />
        )}
        {currentView === View.CERTIFICATE && profile && (
          <CertificateView 
            progress={{ userName: profile.full_name, idNumber: profile.id_number }} 
            onReset={() => setCurrentView(View.DASHBOARD)} 
          />
        )}
      </main>
      <footer className="bg-white border-t border-slate-100 py-16 px-6 no-print text-center">
        <School className="w-12 h-12 text-slate-200 mx-auto mb-6" />
        <p className="font-black text-slate-900 uppercase tracking-widest text-xs mb-2">EduArchive Lasallista</p>
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Plataforma Educativa de Gestión Documental • Bogotá 2024</p>
      </footer>
    </div>
  );
}
