
import React, { useState, useEffect, useCallback } from 'react';
import { 
  BookOpen, 
  GraduationCap, 
  Award, 
  FileText, 
  ChevronRight, 
  CheckCircle2, 
  ArrowLeft,
  LayoutDashboard,
  BrainCircuit,
  AlertCircle,
  Printer,
  Download,
  School,
  Database,
  Lock,
  Mail,
  User,
  LogOut,
  BarChart3,
  Gavel,
  Monitor,
  Layers,
  MoveRight,
  Briefcase
} from 'lucide-react';
import { View, Module, UserProfile, Question } from './types';
import { ACADEMIC_PATH, EVALUATION_QUESTIONS } from './constants';
import { getTutorExplanation } from './geminiService';
import { supabase } from './supabaseClient';

// --- Auth Component ---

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
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        onAuthSuccess(data.user);
      } else {
        // Mejor práctica: Enviar datos adicionales en el registro
        const { data, error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            data: {
              full_name: fullName,
              id_number: idNumber
            }
          }
        });
        if (error) throw error;
        
        if (data.user) {
          // Intentar crear el perfil manualmente si el trigger no existe aún
          // Pero lo hacemos solo si la sesión está activa (Email Confirmation OFF)
          const { error: profileError } = await supabase
            .from('profiles')
            .upsert({ 
              id: data.user.id, 
              full_name: fullName, 
              id_number: idNumber 
            });
          
          if (profileError) {
             console.warn("Aviso de Perfil:", profileError.message);
             // Si falla aquí es usualmente por el RLS del email confirmation.
             // Pero permitimos que el usuario entre si el signUp fue exitoso.
          }
          onAuthSuccess(data.user);
        }
      }
    } catch (err: any) {
      setError(err.message || 'Error en la autenticación');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-900">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden p-8 border border-slate-700/50">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/20">
            <School className="text-white w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">{isLogin ? 'Acceso al Campus' : 'Registro Técnico'}</h2>
          <p className="text-slate-500 text-sm">EduArchive Lasallista - Resolución 02-033</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {!isLogin && (
            <>
              <div className="relative">
                <User className="absolute left-3 top-3 text-slate-400" size={18} />
                <input 
                  type="text" required placeholder="Nombre Completo (Para el Diploma)"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all"
                  value={fullName} onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              <div className="relative">
                <FileText className="absolute left-3 top-3 text-slate-400" size={18} />
                <input 
                  type="text" required placeholder="Cédula de Ciudadanía"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all"
                  value={idNumber} onChange={(e) => setIdNumber(e.target.value)}
                />
              </div>
            </>
          )}
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-slate-400" size={18} />
            <input 
              type="email" required placeholder="Correo Institucional"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all"
              value={email} onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
            <input 
              type="password" required placeholder="Contraseña Segura"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all"
              value={password} onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-xs font-medium border border-red-100">{error}</div>}

          <div className="bg-amber-50 border border-amber-100 p-3 rounded-lg mb-2">
            <p className="text-[10px] text-amber-700 leading-tight">
              <strong>Nota:</strong> Asegúrate de que la "Confirmación de Email" esté desactivada en tu panel de Supabase para evitar errores de permisos.
            </p>
          </div>

          <button 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 transform active:scale-95"
          >
            {loading ? 'Cargando...' : (isLogin ? 'Entrar al Campus' : 'Registrar Matrícula')}
          </button>
        </form>

        <button 
          onClick={() => setIsLogin(!isLogin)}
          className="w-full text-center mt-6 text-sm text-blue-600 font-semibold hover:underline"
        >
          {isLogin ? '¿No tienes cuenta? Inicia el registro' : '¿Ya eres estudiante? Inicia sesión'}
        </button>
      </div>
    </div>
  );
};

// --- Sub-components ---

const Header: React.FC<{ onViewChange: (v: View) => void, currentView: View, onLogout: () => void, user: any }> = ({ onViewChange, currentView, onLogout, user }) => (
  <header className="bg-blue-900 text-white shadow-xl sticky top-0 z-50 no-print border-b border-blue-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onViewChange(View.LANDING)}>
        <div className="bg-yellow-400 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
          <School className="w-6 h-6 text-blue-900" />
        </div>
        <span className="font-bold text-xl tracking-tight hidden sm:block">EduArchive <span className="text-yellow-400">Lasallista</span></span>
      </div>
      <nav className="flex gap-4 items-center">
        {user && currentView !== View.LANDING && (
          <>
            <button onClick={() => onViewChange(View.DASHBOARD)} className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors text-sm font-bold bg-white/5 px-3 py-1.5 rounded-lg">
              <LayoutDashboard size={16} /> Dashboard
            </button>
            <button onClick={onLogout} className="flex items-center gap-1.5 text-red-300 hover:text-red-200 transition-colors text-sm font-bold ml-2">
              <LogOut size={16} /> Salir
            </button>
          </>
        )}
      </nav>
    </div>
  </header>
);

const LandingPage: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <div className="min-h-[calc(100vh-4rem)] flex flex-col bg-white">
    <section className="relative bg-blue-900 text-white py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        <div className="animate-in fade-in slide-in-from-left duration-700">
          <div className="inline-block bg-yellow-400 text-blue-900 px-4 py-1 rounded-full text-sm font-bold mb-6 uppercase tracking-widest shadow-lg">
            Resolución 02-033 | 17/04/24
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
            Técnico Laboral <br/>
            <span className="text-yellow-400">Auxiliar en Archivo</span>
          </h1>
          <p className="text-xl text-blue-100 mb-10 max-w-lg leading-relaxed font-light">
            Domina la gestión documental moderna con certificación oficial. Aprende bajo estándares del AGN y tecnologías de punta en preservación digital.
          </p>
          <button 
            onClick={onStart}
            className="bg-white hover:bg-yellow-400 text-blue-900 px-10 py-5 rounded-2xl font-black text-xl transition-all transform hover:scale-105 shadow-2xl flex items-center gap-3"
          >
            Iniciar Formación <ChevronRight size={24} strokeWidth={3} />
          </button>
        </div>
        <div className="hidden md:block relative animate-in fade-in slide-in-from-right duration-1000">
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=800" className="rounded-[2.5rem] shadow-2xl border-8 border-white/10" alt="Archivo Histórico" />
            <div className="absolute -bottom-10 -left-10 bg-yellow-400 p-8 rounded-3xl shadow-2xl text-blue-900 max-w-[240px] transform hover:-rotate-3 transition-transform">
              <p className="font-black text-4xl mb-1">100%</p>
              <p className="text-sm font-bold uppercase tracking-tight">Legal y Certificado ante el Ministerio</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] -mr-96 -mt-96"></div>
    </section>

    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-black text-blue-900 mb-16 uppercase tracking-widest">Contenido Académico</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
           {ACADEMIC_PATH.map((m, i) => (
             <div key={i} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 text-left hover:bg-blue-50 transition-all group">
               <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                 <BookOpen className="text-blue-600" />
               </div>
               <h3 className="font-black text-xl text-blue-900 mb-3">{m.title}</h3>
               <p className="text-slate-600 text-sm leading-relaxed">{m.description}</p>
             </div>
           ))}
        </div>
      </div>
    </section>
  </div>
);

const Dashboard: React.FC<{ profile: UserProfile, onSelectModule: (m: Module) => void, onStartExam: () => void, onViewCert: () => void }> = ({ profile, onSelectModule, onStartExam, onViewCert }) => {
  const isExamReady = profile.completed_modules.length >= 4;

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 bg-white p-10 rounded-[2rem] shadow-sm border border-slate-100">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-black text-slate-900">Bienvenido, {profile.full_name}</h1>
            <div className="bg-green-100 text-green-700 text-xs font-black px-3 py-1 rounded-full uppercase">Estudiante Activo</div>
          </div>
          <p className="text-slate-500 font-medium">C.C. {profile.id_number} | Registro Institucional: S{profile.id.slice(0,6).toUpperCase()}</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex items-center gap-8 shadow-inner">
            <div className="text-center">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Módulos</p>
              <p className="text-3xl font-black text-blue-600 leading-none">{profile.completed_modules.length}<span className="text-slate-300 text-lg">/{ACADEMIC_PATH.length}</span></p>
            </div>
            <div className="w-px h-10 bg-slate-200" />
            <div className="text-center">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Calificación</p>
              <p className="text-3xl font-black text-green-600 leading-none">{profile.exam_score || '--'}<span className="text-slate-300 text-lg">%</span></p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
          {ACADEMIC_PATH.map(module => (
            <div 
              key={module.id}
              onClick={() => onSelectModule(module)}
              className="module-card group bg-white p-8 rounded-[2rem] border border-slate-200 hover:border-blue-500 hover:shadow-2xl transition-all cursor-pointer relative overflow-hidden flex flex-col"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="module-icon p-4 bg-blue-50 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                  <BookOpen size={28} />
                </div>
                {profile.completed_modules.includes(module.id) ? (
                  <div className="bg-green-100 text-green-600 p-2 rounded-full"><CheckCircle2 size={24} /></div>
                ) : (
                  <div className="bg-slate-50 text-slate-300 p-2 rounded-full"><CheckCircle2 size={24} /></div>
                )}
              </div>
              <h3 className="font-black text-xl text-slate-800 mb-3 group-hover:text-blue-700 transition-colors">{module.title}</h3>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed line-clamp-2">{module.description}</p>
              <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between text-[11px] font-black text-slate-400 uppercase tracking-widest">
                <span>Ciclo {module.ciclo} • Sem {module.semester}</span>
                <span className="flex items-center gap-1 group-hover:text-blue-600 transition-colors">Estudiar Ahora <ChevronRight size={14} /></span>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="bg-blue-900 text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
            <div className="relative z-10">
              <div className="bg-yellow-400 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-xl group-hover:rotate-12 transition-transform">
                <Award className="w-10 h-10 text-blue-900" />
              </div>
              <h3 className="text-3xl font-black mb-4 leading-tight">Certificación de Grado</h3>
              <p className="text-blue-200 text-sm mb-10 leading-relaxed font-medium">
                Al completar la formación, el sistema habilitará automáticamente el examen de suficiencia técnica.
              </p>
              
              {profile.exam_passed ? (
                <button 
                  onClick={onViewCert}
                  className="w-full bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl transform active:scale-95"
                >
                  DESCARGAR DIPLOMA <Download size={22} strokeWidth={3} />
                </button>
              ) : isExamReady ? (
                <button 
                  onClick={onStartExam}
                  className="w-full bg-white hover:bg-yellow-400 text-blue-900 font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xl transform active:scale-95"
                >
                  PRESENTAR EXAMEN <ChevronRight size={22} strokeWidth={3} />
                </button>
              ) : (
                <div className="bg-white/10 p-5 rounded-2xl border border-white/20 backdrop-blur-sm flex items-start gap-3">
                  <AlertCircle className="shrink-0 text-yellow-400" size={20} />
                  <p className="text-xs text-blue-100 font-bold leading-relaxed italic">
                    Requisito: Completar 4 módulos académicos para habilitar evaluación.
                  </p>
                </div>
              )}
            </div>
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl"></div>
          </div>

          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
            <h4 className="font-black text-slate-800 mb-6 flex items-center gap-2 uppercase tracking-widest text-xs">
              <FileText size={18} className="text-blue-600" />
              Biblioteca Técnica
            </h4>
            <div className="space-y-4">
              {['Guía AGN - Foliación', 'Ley 594 de 2000 (PDF)', 'Plantilla FUID Oficial', 'Manual de TRD'].map((r, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl hover:bg-blue-50 cursor-pointer transition-colors border border-transparent hover:border-blue-100 group">
                  <span className="text-sm font-bold text-slate-600 group-hover:text-blue-700">{r}</span>
                  <Download size={16} className="text-slate-300 group-hover:text-blue-600" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Evaluation, Learning, and Certificate Components ---

const LearningView: React.FC<{ module: Module, onComplete: () => void, onBack: () => void }> = ({ module, onComplete, onBack }) => {
  const [explanation, setExplanation] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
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
    <div className="max-w-5xl mx-auto px-4 py-12">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-10 font-black transition-colors">
        <ArrowLeft size={20} /> VOLVER AL TABLERO
      </button>
      <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-blue-900 p-12 text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-yellow-400 text-xs font-black uppercase tracking-[0.3em] mb-4">
              <Award size={16} /> Módulo Técnico Académico
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">{module.title}</h1>
            <p className="text-blue-200 text-lg max-w-2xl font-medium">{module.description}</p>
          </div>
          <div className="absolute right-0 bottom-0 opacity-10 p-10 transform translate-x-1/4 translate-y-1/4">
            <School size={300} />
          </div>
        </div>
        <div className="p-12 grid md:grid-cols-3 gap-16">
          <div className="md:col-span-2 space-y-10">
            <section>
              <h3 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-3">
                <BrainCircuit className="text-blue-600" size={28} /> Tutor Experto IA
              </h3>
              {loading ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-100 rounded"></div>
                  <div className="h-4 bg-slate-100 rounded w-5/6"></div>
                </div>
              ) : (
                <div className="prose prose-blue prose-lg max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap font-medium">
                  {explanation}
                </div>
              )}
            </section>
          </div>
          <div className="space-y-8">
            <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 shadow-inner">
              <h4 className="font-black text-blue-900 mb-6 uppercase tracking-widest text-xs">Objetivos de Aprendizaje</h4>
              <ul className="space-y-4">
                {module.content.map((c, i) => (
                  <li key={i} className="flex gap-3 text-sm font-bold text-blue-800">
                    <CheckCircle2 size={18} className="shrink-0 text-blue-400" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button 
              onClick={onComplete}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-xl transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
            >
              FINALIZAR MÓDULO <CheckCircle2 size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const EvaluationView: React.FC<{ onFinish: (score: number) => void }> = ({ onFinish }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const question = EVALUATION_QUESTIONS[currentIdx];

  const handleSelect = (idx: number) => { if (!submitted) setAnswers(p => ({ ...p, [question.id]: idx })); };
  const next = () => {
    if (currentIdx < EVALUATION_QUESTIONS.length - 1) setCurrentIdx(c => c + 1);
    else {
      setSubmitted(true);
      const score = EVALUATION_QUESTIONS.reduce((a, q) => a + (answers[q.id] === q.correctAnswer ? 1 : 0), 0);
      onFinish((score / EVALUATION_QUESTIONS.length) * 100);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="bg-white rounded-[3rem] shadow-2xl p-12 md:p-16 border border-slate-100">
        <div className="flex justify-between items-end mb-12">
          <div>
            <div className="bg-blue-100 text-blue-700 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-3 inline-block">Examen Final de Suficiencia</div>
            <h2 className="text-3xl font-black text-slate-900 leading-tight">Evaluación Técnica <br/>Programa de Archivo</h2>
          </div>
          <div className="text-right">
            <p className="text-slate-400 text-xs font-black mb-1 uppercase tracking-widest">Progreso</p>
            <p className="text-4xl font-black text-blue-600 leading-none">{currentIdx + 1}<span className="text-slate-200">/20</span></p>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-black text-slate-800 mb-10 leading-snug">{question.text}</h3>
          <div className="space-y-4">
            {question.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className={`w-full text-left p-6 rounded-2xl border-2 transition-all flex items-center justify-between group ${
                  answers[question.id] === i ? 'border-blue-600 bg-blue-50 text-blue-900' : 'border-slate-100 hover:border-blue-200 text-slate-600'
                }`}
              >
                <span className="font-black text-lg">{opt}</span>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${answers[question.id] === i ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-500/30' : 'border-slate-200'}`}>
                  {answers[question.id] === i && <CheckCircle2 size={16} className="text-white" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        <button
          disabled={answers[question.id] === undefined}
          onClick={next}
          className="w-full bg-slate-900 disabled:opacity-50 hover:bg-slate-800 text-white font-black py-5 rounded-2xl transition-all shadow-xl flex items-center justify-center gap-3 text-lg"
        >
          {currentIdx === EVALUATION_QUESTIONS.length - 1 ? 'FINALIZAR EVALUACIÓN' : 'SIGUIENTE PREGUNTA'} <ChevronRight size={24} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
};

const CertificateView: React.FC<{ progress: any, onReset: () => void }> = ({ progress, onReset }) => (
  <div className="max-w-5xl mx-auto px-4 py-16">
    <div className="flex justify-between items-center mb-10 no-print">
      <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">🎓 Certificación</h1>
      <div className="flex gap-4">
        <button onClick={() => window.print()} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-black hover:bg-blue-700 transition-all shadow-lg flex items-center gap-2"><Printer size={20} /> IMPRIMIR</button>
        <button onClick={onReset} className="bg-slate-200 text-slate-700 px-8 py-3 rounded-xl font-black hover:bg-slate-300 transition-all">VOLVER</button>
      </div>
    </div>

    <div className="bg-white p-20 shadow-2xl rounded-sm border-[16px] border-blue-900/10 relative overflow-hidden mb-16 print:shadow-none print:border-[12px]">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none flex flex-wrap gap-24 p-12 rotate-12">{Array.from({ length: 48 }).map((_, i) => <School key={i} size={84} />)}</div>
      <div className="relative z-10 text-center space-y-10">
        <div className="flex justify-center mb-6">
          <div className="w-28 h-28 bg-blue-900 rounded-full flex items-center justify-center shadow-2xl"><School className="text-yellow-400 w-16 h-16" /></div>
        </div>
        <div className="space-y-3">
          <h2 className="text-blue-900 font-black tracking-[0.4em] uppercase text-sm">Certificado de Excelencia Académica</h2>
          <p className="text-slate-400 font-black italic text-xs tracking-widest">Aprobado por el Consejo Superior - Resolución 02-033 de 17/04/2024</p>
        </div>
        <div className="space-y-6">
          <p className="text-2xl text-slate-500 font-serif italic">Se hace constar que el estudiante ha recibido el título de:</p>
          <h1 className="text-5xl md:text-7xl font-black text-blue-900 uppercase leading-none tracking-tighter">
            Técnico Laboral en Auxiliar <br/>
            <span className="text-yellow-600">en Archivo y Registro</span>
          </h1>
        </div>
        <div className="space-y-3 py-10">
          <p className="text-2xl text-slate-400 font-serif italic">Otorgado a:</p>
          <p className="text-5xl md:text-6xl font-serif font-black text-slate-900 underline decoration-slate-200 underline-offset-8">{progress.userName}</p>
          <p className="text-slate-400 font-black tracking-widest">C.C. {progress.idNumber}</p>
        </div>
        <p className="max-w-2xl mx-auto text-slate-600 text-sm leading-relaxed font-medium">Habiendo acreditado suficiencia técnica y teórica en el plan de estudios institucional, cumpliendo con la Ley General de Archivos (594 de 2000) y las directrices de preservación del Archivo General de la Nación.</p>
        <div className="pt-20 grid grid-cols-2 gap-24 max-w-3xl mx-auto">
          <div className="border-t-2 border-slate-300 pt-4 text-center">
            <p className="font-black text-slate-900 uppercase text-[11px] tracking-widest">Dr. Ricardo Castaño</p>
            <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Rector Institucional</p>
          </div>
          <div className="border-t-2 border-slate-300 pt-4 text-center">
            <p className="font-black text-slate-900 uppercase text-[11px] tracking-widest">Dra. María Elena Rojas</p>
            <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Secretaría General</p>
          </div>
        </div>
        <div className="pt-10 flex justify-center items-center gap-10">
          <div className="bg-slate-50 px-6 py-2 rounded-full border border-slate-100"><p className="text-[10px] font-black text-slate-400 tracking-widest uppercase">REGISTRO: AG-{Math.floor(Math.random()*9000)}-{new Date().getFullYear()}</p></div>
        </div>
      </div>
    </div>

    <div className="bg-white p-16 shadow-2xl border border-slate-100 text-slate-900 space-y-10 font-serif leading-relaxed print:shadow-none">
       <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl font-black uppercase underline decoration-double">ACTA DE GRADO No. AG-{Math.floor(Math.random()*5000)}</h2>
          <p className="text-xs font-black tracking-widest uppercase text-slate-500">Institución Educativa Técnica Lasallista - Resolución SED 02-033</p>
       </div>
       <p className="text-justify text-sm">En la ciudad de Bogotá D.C., República de Colombia, a los {new Date().getDate()} días del mes de {new Date().toLocaleString('es-ES', { month: 'long' })} del año {new Date().getFullYear()}, se procedió a protocolizar el grado del estudiante <strong>{progress.userName}</strong>, identificado con cédula <strong>{progress.idNumber}</strong>.</p>
       <div className="space-y-6">
         <p className="font-black underline uppercase text-sm">CONSIDERANDOS:</p>
         <ol className="list-decimal pl-6 space-y-3 text-sm italic">
           <li>Que el estudiante cumplió con los créditos académicos de 3 semestres según el plan de estudios vigente.</li>
           <li>Que aprobó el examen de suficiencia técnica con una calificación de {progress.score}% (Aprobación mínima 80%).</li>
           <li>Que se encuentra a paz y salvo por todo concepto con la Institución.</li>
         </ol>
       </div>
       <p className="text-center font-black pt-16 uppercase text-sm tracking-widest">EN FE DE LO ANTERIOR FIRMAN:</p>
       <div className="grid grid-cols-2 gap-20 pt-16 pb-10">
          <div className="border-b border-slate-900 h-10"></div>
          <div className="border-b border-slate-900 h-10"></div>
          <p className="text-center text-[9px] font-black uppercase tracking-tighter">Firma del Graduando</p>
          <p className="text-center text-[9px] font-black uppercase tracking-tighter">Firma Registro Académico</p>
       </div>
    </div>
  </div>
);

export default function App() {
  const [currentView, setCurrentView] = useState<View>(View.LANDING);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async (userId: string) => {
    // Intentar buscar el perfil con varios reintentos por si el trigger está procesando
    const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
    if (!error && data) {
      setProfile(data);
    } else {
      // Si el perfil no existe, crearlo con los datos de la sesión (metadatos)
      const { data: sessionData } = await supabase.auth.getSession();
      const metadata = sessionData.session?.user.user_metadata;
      if (metadata) {
        const { data: newProfile, error: insertError } = await supabase
          .from('profiles')
          .upsert({ 
            id: userId, 
            full_name: metadata.full_name || 'Estudiante', 
            id_number: metadata.id_number || 'N/A' 
          })
          .select()
          .single();
        if (!insertError && newProfile) setProfile(newProfile);
      }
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
    if (!user) return;
    const { data, error } = await supabase.from('profiles').update(updates).eq('id', user.id).select().single();
    if (!error && data) setProfile(data);
  };

  const handleModuleComplete = async () => {
    if (selectedModule && profile) {
      const newModules = [...new Set([...profile.completed_modules, selectedModule.id])];
      await updateProfile({ completed_modules: newModules });
      setCurrentView(View.DASHBOARD);
      setSelectedModule(null);
    }
  };

  const handleExamFinish = async (score: number) => {
    const passed = score >= 80;
    await updateProfile({ exam_passed: passed, exam_score: Math.round(score) });
    if (passed) setCurrentView(View.CERTIFICATE);
    else {
      alert(`Puntaje: ${Math.round(score)}%. Mínimo 80% requerido.`);
      setCurrentView(View.DASHBOARD);
    }
  };

  if (loading) return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white font-black tracking-widest uppercase">Cargando Campus...</div>;

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900">
      <Header onViewChange={setCurrentView} currentView={currentView} onLogout={handleLogout} user={user} />
      <main>
        {currentView === View.LANDING && <LandingPage onStart={() => user ? setCurrentView(View.DASHBOARD) : setCurrentView(View.AUTH)} />}
        {currentView === View.AUTH && <AuthView onAuthSuccess={handleAuthSuccess} />}
        {currentView === View.DASHBOARD && profile && <Dashboard profile={profile} onSelectModule={(m) => { setSelectedModule(m); setCurrentView(View.LEARNING); }} onStartExam={() => setCurrentView(View.EVALUATION)} onViewCert={() => setCurrentView(View.CERTIFICATE)} />}
        {currentView === View.LEARNING && selectedModule && <LearningView module={selectedModule} onComplete={handleModuleComplete} onBack={() => { setCurrentView(View.DASHBOARD); setSelectedModule(null); }} />}
        {currentView === View.EVALUATION && <EvaluationView onFinish={handleExamFinish} />}
        {currentView === View.CERTIFICATE && profile && <CertificateView progress={{ userName: profile.full_name, idNumber: profile.id_number, score: profile.exam_score, completedModules: profile.completed_modules, examPassed: profile.exam_passed }} onReset={() => setCurrentView(View.DASHBOARD)} />}
      </main>
      <footer className="bg-white border-t border-slate-200 py-16 px-6 no-print">
        <div className="max-w-7xl mx-auto text-center">
          <School className="w-12 h-12 text-blue-900 mx-auto mb-6" />
          <p className="font-black text-blue-900 uppercase tracking-widest text-sm mb-2">EduArchive Lasallista</p>
          <p className="text-slate-400 text-xs font-bold leading-relaxed max-w-md mx-auto">
            Programa de formación técnica líder en archivística y gestión documental. <br/>
            Bogotá D.C. - Resolución 02-033 de 2024.
          </p>
        </div>
      </footer>
    </div>
  );
}
