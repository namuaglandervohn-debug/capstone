import { useState, FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router';
import {
  Building2, Eye, EyeOff, LogIn, UserPlus,
  ChevronRight, ShieldCheck, BarChart2, Users, FileText, Star,
  AlertCircle, CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../context/RoleContext';
import { Link } from 'react-router';

const primary = '#359A6F';

// ── Carousel images (hospitality scenes) ──────────────────────────────────────
const CAROUSEL_SLIDES = [
  {
    url: 'https://images.unsplash.com/photo-1762117361035-5cd4f9c24795?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNvcnQlMjBwb29sJTIwdHJvcGljYWwlMjBvdXRkb29yJTIwZGluaW5nfGVufDF8fHx8MTc3NzM4NDcxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'The Pool',
    desc: 'Aquatics & Recreation',
  },
  {
    url: 'https://images.unsplash.com/photo-1776993298456-98c71c0e177e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcmVzdGF1cmFudCUyMGZpbmUlMjBkaW5pbmclMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzczODQ3MTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'Maria Clara Restaurant',
    desc: 'Fine Dining & Events',
  },
  {
    url: 'https://images.unsplash.com/photo-1770123024494-776bc2d3836b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBjYWZlJTIwYmFyaXN0YSUyMGFydGlzYW58ZW58MXx8fHwxNzc3Mzg0NzEyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'Café Buenaventura',
    desc: 'Artisan Coffee & Café',
  },
  {
    url: 'https://images.unsplash.com/photo-1766937754702-6c92a3804e1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwZ3JpbGwlMjBiYXJiZWN1ZSUyMGhvc3BpdGFsaXR5JTIwZXZlbnR8ZW58MXx8fHwxNzc3Mzg0NzEyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'Payag Grill',
    desc: 'Outdoor Grill & Events',
  },
];

// ── Background Carousel ───────────────────────────────────────────────────────
function BackgroundCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0">
      {/* Images */}
      {CAROUSEL_SLIDES.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-[1500ms] ease-in-out"
          style={{ opacity: current === i ? 1 : 0 }}
        >
          <img
            src={slide.url}
            alt={slide.caption}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, rgba(13,26,18,0.92) 0%, rgba(26,53,38,0.80) 50%, rgba(13,26,18,0.88) 100%)' }}
      />
      {/* Bottom slide indicator */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {CAROUSEL_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="rounded-full transition-all duration-300"
            style={{
              width: current === i ? '20px' : '6px',
              height: '6px',
              background: current === i ? primary : 'rgba(255,255,255,0.3)',
            }}
          />
        ))}
      </div>
      {/* Caption chip */}
      <div className="absolute bottom-12 left-10 z-10">
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2 border border-white/15">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <div>
            <p className="text-white font-semibold" style={{ fontSize: '11px' }}>{CAROUSEL_SLIDES[current].caption}</p>
            <p className="text-gray-300" style={{ fontSize: '10px' }}>{CAROUSEL_SLIDES[current].desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Demo Accounts ─────────────────────────────────────────────────────────────
const DEMO_ACCOUNTS = [
  {
    name: 'Ana Reyes',
    email: 'admin@buenaventura.ph',
    password: 'demo2026',
    role: 'HR Admin' as UserRole,
    outlet: 'All Outlets',
    initials: 'AR',
    badge: 'HR Admin',
    badgeColor: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
    desc: 'Full system access',
  },
  {
    name: 'Carlos Mendoza',
    email: 'gm@buenaventura.ph',
    password: 'demo2026',
    role: 'General Manager' as UserRole,
    outlet: 'All Outlets',
    initials: 'CM',
    badge: 'General Manager',
    badgeColor: 'bg-purple-500/15 text-purple-400 border border-purple-500/20',
    desc: 'Approvals & analytics',
  },
  {
    name: 'Mia Santos',
    email: 'supervisor@buenaventura.ph',
    password: 'demo2026',
    role: 'Supervisor' as UserRole,
    outlet: 'Maria Clara R&R',
    initials: 'MS',
    badge: 'Supervisor',
    badgeColor: 'bg-amber-500/15 text-amber-400 border border-amber-500/20',
    desc: 'Team management',
  },
  {
    name: 'Jose Dela Cruz',
    email: 'employee@buenaventura.ph',
    password: 'demo2026',
    role: 'Employee' as UserRole,
    outlet: 'Café Buenaventura',
    initials: 'JD',
    badge: 'Employee',
    badgeColor: 'bg-sky-500/15 text-sky-400 border border-sky-500/20',
    desc: 'Self-service portal',
  },
];

const ROLES: UserRole[] = ['HR Admin', 'General Manager', 'Supervisor', 'Employee'];

const OUTLETS = [
  'Maria Clara Restaurant',
  'Pool',
  'Café Buenaventura',
  'Payag Grill',
  'All Outlets',
];

const OUTLET_POSITIONS: Record<string, string[]> = {
  'Maria Clara Restaurant': ['Server', 'Head Server', 'Chef', 'Sous Chef', 'Host/Hostess', 'Cashier', 'Kitchen Staff', 'F&B Supervisor'],
  'Pool':                   ['Lifeguard', 'Head Lifeguard', 'Pool Attendant', 'Aqua Instructor', 'Recreation Staff', 'Facilities Coordinator'],
  'Café Buenaventura':      ['Barista', 'Head Barista', 'Cashier', 'Café Attendant', 'Shift Supervisor', 'Drive-Thru Operator'],
  'Payag Grill':            ['Grill Chef', 'Head Grill Chef', 'Server', 'Event Coordinator', 'Kitchen Staff', 'Cashier', 'Station Operator'],
  'All Outlets':            ['HR Officer', 'Payroll Specialist', 'Operations Manager', 'Administrative Staff'],
};

const FEATURES = [
  { icon: Users, text: 'Centralized Employee Records' },
  { icon: BarChart2, text: 'DSS Analytics Dashboard' },
  { icon: FileText, text: 'Multi-Level Request Workflow' },
  { icon: Star, text: 'Performance Evaluation' },
  { icon: ShieldCheck, text: 'Role-Based Access Control' },
];

function getInitials(name: string) {
  return name.trim().split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
}

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPw, setLoginPw] = useState('');

  // Register fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regRole, setRegRole] = useState<UserRole>('Employee');
  const [regOutlet, setRegOutlet] = useState('');
  const [regPosition, setRegPosition] = useState('');
  const [regPw, setRegPw] = useState('');
  const [regConfirm, setRegConfirm] = useState('');

  // When outlet changes, reset position
  const handleOutletChange = (outlet: string) => {
    setRegOutlet(outlet);
    setRegPosition(OUTLET_POSITIONS[outlet]?.[0] ?? '');
  };

  // ── Quick-fill demo account ────────────────────────────────────────────────
  const fillDemo = (acct: typeof DEMO_ACCOUNTS[0]) => {
    setLoginEmail(acct.email);
    setLoginPw(acct.password);
    setError('');
  };

  // ── Login submit ──────────────────────────────────────────────────────────
  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!loginEmail || !loginPw) { setError('Please enter your email and password.'); return; }

    setLoading(true);
    setTimeout(() => {
      const match = DEMO_ACCOUNTS.find(
        a => a.email.toLowerCase() === loginEmail.toLowerCase() && a.password === loginPw
      );
      if (match) {
        login({ name: match.name, email: match.email, role: match.role, outlet: match.outlet, initials: match.initials });
        navigate('/');
      } else {
        setError('Invalid email or password. Try a demo account below.');
      }
      setLoading(false);
    }, 800);
  };

  // ── Register submit ───────────────────────────────────────────────────────
  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!regName || !regEmail || !regPw || !regConfirm || !regOutlet) { setError('Please fill in all fields.'); return; }
    if (regPw !== regConfirm) { setError('Passwords do not match.'); return; }
    if (regPw.length < 6) { setError('Password must be at least 6 characters.'); return; }

    setLoading(true);
    setTimeout(() => {
      login({
        name: regName,
        email: regEmail,
        role: regRole,
        outlet: regOutlet,
        initials: getInitials(regName),
      });
      setSuccess('Account created! Redirecting…');
      setTimeout(() => navigate('/'), 800);
      setLoading(false);
    }, 900);
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#F0F4F2' }}>
      {/* ── Left Panel ──────────────────────────────────────────────────── */}
      <div
        className="hidden lg:flex flex-col w-[480px] xl:w-[520px] shrink-0 relative overflow-hidden"
        style={{ background: '#0D1A12' }}
      >
        {/* Dynamic image carousel */}
        <BackgroundCarousel />

        <div className="relative z-10 flex flex-col h-full px-10 py-12">
          {/* Brand */}
          <div className="flex items-center gap-3 mb-16">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center shadow-lg" style={{ background: primary }}>
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-base leading-tight">Buenaventura Estate</p>
              <p className="text-xs font-medium" style={{ color: primary }}>HRIS · Decision Support System</p>
            </div>
          </div>

          {/* Headline */}
          <div className="mb-10">
            <h1 className="text-white text-4xl font-black leading-tight mb-4">
              Workforce<br />Intelligence,<br />
              <span style={{ color: primary }}>Unified.</span>
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed">
              The complete HR management platform for Maria Clara R&R,<br />
              Café Buenaventura, and Payag Grill — all in one place.
            </p>
          </div>

          {/* Features list */}
          <div className="space-y-3 mb-auto">
            {FEATURES.map((f) => (
              <div key={f.text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(53,154,111,0.15)' }}>
                  <f.icon className="w-4 h-4" style={{ color: primary }} />
                </div>
                <span className="text-gray-300 text-sm">{f.text}</span>
              </div>
            ))}
          </div>

          {/* Bottom spacer for carousel caption */}
          <div className="mt-10 pb-20" />
        </div>
      </div>

      {/* ── Right Panel ─────────────────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
        <div className="w-full max-w-md">

          {/* Mobile brand */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: primary }}>
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm">Buenaventura Estate</p>
              <p className="text-xs" style={{ color: primary }}>HRIS · DSS</p>
            </div>
          </div>

          {/* Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-gray-100">
              <button
                onClick={() => { setTab('login'); setError(''); setSuccess(''); }}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors ${tab === 'login' ? 'text-white' : 'text-gray-400 hover:text-gray-600'}`}
                style={tab === 'login' ? { background: primary } : {}}
              >
                <LogIn className="w-4 h-4" /> Sign In
              </button>
              <button
                onClick={() => { setTab('register'); setError(''); setSuccess(''); }}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors ${tab === 'register' ? 'text-white' : 'text-gray-400 hover:text-gray-600'}`}
                style={tab === 'register' ? { background: primary } : {}}
              >
                <UserPlus className="w-4 h-4" /> Register
              </button>
            </div>

            <div className="p-7">
              {/* Error / Success */}
              {error && (
                <div className="flex items-center gap-2 mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}
              {success && (
                <div className="flex items-center gap-2 mb-4 p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-xs text-emerald-600">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {success}
                </div>
              )}

              {/* ── LOGIN FORM ─────────────────────────────────────────── */}
              {tab === 'login' && (
                <>
                  <div className="mb-6">
                    <h2 className="text-gray-900 font-bold text-xl mb-1">Welcome back</h2>
                    <p className="text-gray-400 text-xs">Sign in to your Buenaventura HRIS account</p>
                  </div>

                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        value={loginEmail}
                        onChange={e => setLoginEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 transition-all bg-gray-50 text-gray-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Password</label>
                      <div className="relative">
                        <input
                          type={showPw ? 'text' : 'password'}
                          value={loginPw}
                          onChange={e => setLoginPw(e.target.value)}
                          placeholder="••••••••"
                          className="w-full px-4 py-2.5 pr-11 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 transition-all bg-gray-50 text-gray-800"
                        />
                        <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                          {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 transition-opacity disabled:opacity-70"
                      style={{ background: primary }}
                    >
                      {loading ? (
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <><LogIn className="w-4 h-4" /> Sign In</>
                      )}
                    </button>
                  </form>

                  {/* Demo accounts */}
                  <div className="mt-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex-1 h-px bg-gray-100" />
                      <span className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Demo Accounts</span>
                      <div className="flex-1 h-px bg-gray-100" />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {DEMO_ACCOUNTS.map((acct) => (
                        <button
                          key={acct.role}
                          onClick={() => fillDemo(acct)}
                          className="group text-left p-3 rounded-xl border border-gray-100 hover:border-[#359A6F]/30 hover:bg-[#EBF5F0]/50 transition-all"
                        >
                          <div className="flex items-center gap-2 mb-1.5">
                            <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0" style={{ background: primary }}>
                              {acct.initials}
                            </div>
                            <span className="text-[11px] font-semibold text-gray-700 truncate">{acct.name}</span>
                          </div>
                          <span className={`inline-flex items-center text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${acct.badgeColor}`}>
                            {acct.badge}
                          </span>
                          <div className="flex items-center gap-1 mt-1">
                            <span className="text-[10px] text-gray-400">{acct.desc}</span>
                            <ChevronRight className="w-2.5 h-2.5 text-gray-300 group-hover:text-[#359A6F] transition-colors ml-auto shrink-0" />
                          </div>
                        </button>
                      ))}
                    </div>
                    <p className="text-center text-[10px] text-gray-400 mt-2.5">
                      Password for all demo accounts: <span className="font-mono font-semibold text-gray-500">demo2026</span>
                    </p>
                  </div>
                </>
              )}

              {/* ── REGISTER FORM ──────────────────────────────────────── */}
              {tab === 'register' && (
                <>
                  <div className="mb-5">
                    <h2 className="text-gray-900 font-bold text-xl mb-1">Create Account</h2>
                    <p className="text-gray-400 text-xs">Register a new HRIS user for Buenaventura Estate</p>
                  </div>

                  <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Full Name</label>
                      <input
                        type="text"
                        value={regName}
                        onChange={e => setRegName(e.target.value)}
                        placeholder="e.g. Maria Santos"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 transition-all bg-gray-50 text-gray-800"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        value={regEmail}
                        onChange={e => setRegEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 transition-all bg-gray-50 text-gray-800"
                      />
                    </div>

                    {/* System Role */}
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">System Role</label>
                      <select
                        value={regRole}
                        onChange={e => setRegRole(e.target.value as UserRole)}
                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] bg-gray-50 text-gray-800"
                      >
                        {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                      <p className="text-[10px] text-gray-400 mt-1">Determines access level within the HRIS</p>
                    </div>

                    {/* Outlet — split into distinct options */}
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Outlet Assignment</label>
                      <select
                        value={regOutlet}
                        onChange={e => handleOutletChange(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] bg-gray-50 text-gray-800"
                      >
                        <option value="" disabled>Select an outlet…</option>
                        {OUTLETS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>

                    {/* Cascading Position — only appears when an outlet is selected */}
                    {regOutlet && (
                      <div className="animate-in fade-in slide-in-from-top-1 duration-200">
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">
                          Position / Job Title
                          <span className="ml-1.5 text-[#359A6F] font-semibold">· {regOutlet}</span>
                        </label>
                        <select
                          value={regPosition}
                          onChange={e => setRegPosition(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm border-2 border-[#359A6F]/30 rounded-xl focus:outline-none focus:border-[#359A6F] bg-[#EBF5F0]/40 text-gray-800"
                        >
                          {(OUTLET_POSITIONS[regOutlet] ?? []).map(p => (
                            <option key={p} value={p}>{p}</option>
                          ))}
                        </select>
                        <p className="text-[10px] text-[#359A6F] mt-1 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#359A6F] inline-block" />
                          Role options filtered for <span className="font-semibold">{regOutlet}</span>
                        </p>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Password</label>
                      <div className="relative">
                        <input
                          type={showPw ? 'text' : 'password'}
                          value={regPw}
                          onChange={e => setRegPw(e.target.value)}
                          placeholder="Min. 6 characters"
                          className="w-full px-4 py-2.5 pr-11 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 transition-all bg-gray-50 text-gray-800"
                        />
                        <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                          {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Confirm Password</label>
                      <div className="relative">
                        <input
                          type={showConfirm ? 'text' : 'password'}
                          value={regConfirm}
                          onChange={e => setRegConfirm(e.target.value)}
                          placeholder="Repeat password"
                          className="w-full px-4 py-2.5 pr-11 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 transition-all bg-gray-50 text-gray-800"
                        />
                        <button type="button" onClick={() => setShowConfirm(v => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                          {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {regPw && regConfirm && regPw !== regConfirm && (
                        <p className="text-[10px] text-red-500 mt-1">Passwords do not match</p>
                      )}
                      {regPw && regConfirm && regPw === regConfirm && (
                        <p className="text-[10px] text-emerald-500 mt-1 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Passwords match</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 transition-opacity disabled:opacity-70"
                      style={{ background: primary }}
                    >
                      {loading ? (
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <><UserPlus className="w-4 h-4" /> Create Account</>
                      )}
                    </button>
                  </form>

                  <p className="text-center text-[11px] text-gray-400 mt-4">
                    Already have an account?{' '}
                    <button onClick={() => setTab('login')} className="font-semibold" style={{ color: primary }}>
                      Sign In
                    </button>
                  </p>
                </>
              )}
            </div>
          </div>

          <p className="text-center text-[11px] text-gray-400 mt-5">
            © 2026 Buenaventura Estate · HRIS & Decision Support System
          </p>

          {/* ── Careers / Applicant Portal ── */}
          <div className="mt-6 rounded-2xl border-2 border-dashed border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#EBF5F0' }}>
                <Building2 className="w-4 h-4" style={{ color: primary }} />
              </div>
              <div>
                <p className="text-gray-800 font-semibold" style={{ fontSize: '13px' }}>Careers / Applicant Portal</p>
                <p className="text-gray-400" style={{ fontSize: '10px' }}>External candidates — no login required</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/recruitment"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 text-white hover:opacity-90 transition-opacity"
                style={{ background: primary, fontSize: '12px', fontWeight: 500, borderColor: primary }}
              >
                <UserPlus className="w-3.5 h-3.5" /> Apply Now
              </Link>
              <Link
                to="/applicant-portal"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 hover:bg-[#EBF5F0]/50 transition-colors"
                style={{ borderColor: primary, color: primary, fontSize: '12px', fontWeight: 500 }}
              >
                <ChevronRight className="w-3.5 h-3.5" /> Track Status
              </Link>
            </div>
            <p className="text-center text-gray-400 mt-2.5" style={{ fontSize: '10px' }}>
              Join Maria Clara Restaurant, Café Buenaventura, or Payag Grill
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}