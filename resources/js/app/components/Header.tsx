import { useState, useRef, useEffect } from 'react';
import {
  Bell, Search, Calendar, Menu, X,
  User, Lock, Eye, EyeOff,
  LogOut, Monitor, Moon, Sun, ChevronDown,
  Info, AlertCircle, CheckCircle2,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';
import { useRole } from '../context/RoleContext';
import { useAuth } from '../context/AuthContext';
import { useSidebar } from '../context/SidebarContext';
import { useTheme, Theme } from '../context/ThemeContext';
import { juanNotifications } from '../data/juanData';

const PAGE_META: Record<string, { title: string; desc: string }> = {
  '/':                       { title: 'DSS Analytics Dashboard',    desc: 'Decision support insights for Buenaventura Estate'         },
  '/employees':              { title: 'Employee Management',         desc: 'Centralized employee records across all outlets'           },
  '/attendance':             { title: 'Biometric Attendance',        desc: 'Automated processing of attendance & time logs'           },
  '/requests':               { title: 'Request Management',          desc: 'Multi-level leave, overtime & undertime workflows'        },
  '/performance':            { title: 'Performance Evaluation',      desc: 'Objective scoring and recognition module'                 },
  '/employee':               { title: 'My Personal Portal',          desc: 'Self-service hub for schedules, payslips & requests'     },
  '/outlets/maria-clara':    { title: 'Maria Clara Restaurant',      desc: 'Live operations dashboard · Fine Dining'                 },
  '/outlets/pool':           { title: 'The Pool',                    desc: 'Live operations dashboard · Aquatics & Recreation'       },
  '/outlets/payag':          { title: 'Payag Grill',                 desc: 'Live operations dashboard · Outdoor Grill & Events'      },
  '/outlets/cafe':           { title: 'Café Buenaventura',           desc: 'Live operations dashboard · Café & Artisan Coffee'       },
  '/ats':                    { title: 'ATS Pipeline',                desc: 'Applicant tracking & recruitment management'             },
  '/ats/manager':            { title: 'Interview Evaluation',        desc: 'Evaluate candidates and issue hiring decisions'          },
  '/ats/hired':              { title: 'New Employee Profile',        desc: 'Auto-populated profile from hire conversion'            },
  '/recruitment':            { title: 'Job Application',             desc: 'Apply for a position at Buenaventura Estate'            },
  '/applicant-portal':       { title: 'Applicant Portal',           desc: 'Track your application status and messages'             },
  '/payroll':                { title: 'Payroll Management',          desc: 'Automated timekeeping computation & payslip records'    },
  '/system-settings':        { title: 'System Settings',            desc: 'DSS configuration, RBAC, and system automation'        },
  '/hr-documents':           { title: 'HR Documents',               desc: 'Centralized records management across all outlets'      },
  '/employee/digital-requests': { title: 'Digital Requests',        desc: 'Submit leave, overtime, and undertime requests'         },
};

// ─── Admin Notifications (global/HR-level) ────────────────────────────────────
const ADMIN_NOTIFICATIONS = [
  {
    id: 1,
    icon: AlertCircle,
    iconColor: '#F59E0B',
    iconBg: '#FFF8EB',
    title: '3 Pending Requests Require Action',
    body: 'Overtime requests from Maria Clara R&R are awaiting your approval.',
    time: '5 min ago',
    read: false,
  },
  {
    id: 2,
    icon: CheckCircle2,
    iconColor: '#359A6F',
    iconBg: '#EBF5F0',
    title: 'Payroll Processing Complete',
    body: 'April 2026 payroll has been successfully processed for all outlets.',
    time: '1 hr ago',
    read: false,
  },
  {
    id: 3,
    icon: Info,
    iconColor: '#3B82F6',
    iconBg: '#EFF6FF',
    title: 'New Employee Onboarded',
    body: 'Juan dela Cruz (EMP-076) has been added to Payag Grill.',
    time: '3 hrs ago',
    read: false,
  },
];

function NotificationBell() {
  const { role } = useRole();
  const isEmployee = role === 'Employee';

  const initialNotifs = isEmployee
    ? juanNotifications.map(n => ({ ...n }))
    : ADMIN_NOTIFICATIONS.map(n => ({ ...n }));

  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifs);
  const ref = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="relative" ref={ref}>
      {/* Bell Button */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Notifications"
        className={`
          relative p-2 rounded-xl transition-all duration-150
          ${open
            ? 'bg-[#359A6F] text-white shadow-lg shadow-[#359A6F]/30'
            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
          }
        `}
      >
        <Bell className="w-[18px] h-[18px]" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
            <span className="text-[9px] font-bold text-white leading-none px-0.5">{unreadCount}</span>
          </span>
        )}
      </button>

      {/* Notification Popover */}
      {open && (
        <div className="absolute right-0 top-full mt-2.5 w-[360px] bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
          {/* Popover Header */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <h2 className="text-gray-900 font-semibold" style={{ fontSize: '14px' }}>
                {isEmployee ? 'My Notifications' : 'Notifications'}
              </h2>
              {unreadCount > 0 && (
                <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                  {unreadCount} new
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={markAllRead}
                className="text-[11px] font-medium text-[#359A6F] hover:text-[#2a7d5a] px-2 py-1 rounded-lg hover:bg-[#EBF5F0] transition-colors"
              >
                Mark all as read
              </button>
              <button
                onClick={() => setOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Role badge strip for Employee */}
          {isEmployee && (
            <div className="px-4 py-2 bg-[#EBF5F0]/60 border-b border-[#EBF5F0]">
              <p className="text-[#359A6F]" style={{ fontSize:'10px', fontWeight:500 }}>
                Showing only notifications for <span className="font-bold">Juan Dela Cruz (EMP-123)</span>
              </p>
            </div>
          )}

          {/* Notification List */}
          <div className="divide-y divide-gray-50 max-h-[340px] overflow-y-auto">
            {notifications.map(n => (
              <div
                key={n.id}
                className={`flex items-start gap-3 px-4 py-3.5 cursor-pointer transition-colors ${
                  n.read ? 'bg-white hover:bg-gray-50' : 'bg-[#F8FDF9] hover:bg-[#EBF5F0]/60'
                }`}
                onClick={() => setNotifications(prev => prev.map(item => item.id === n.id ? { ...item, read: true } : item))}
              >
                <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5" style={{ background: n.iconBg }}>
                  <n.icon className="w-4 h-4" style={{ color: n.iconColor }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-gray-900 leading-snug ${n.read ? 'font-normal' : 'font-semibold'}`} style={{ fontSize: '12px' }}>
                      {n.title}
                    </p>
                    {!n.read && <div className="w-2 h-2 rounded-full bg-[#359A6F] shrink-0 mt-1" />}
                  </div>
                  <p className="text-gray-500 mt-0.5 leading-snug line-clamp-2" style={{ fontSize: '11px' }}>{n.body}</p>
                  <p className="text-gray-400 mt-1" style={{ fontSize: '10px' }}>{n.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-100 px-4 py-3 bg-gray-50">
            <button className="w-full text-center text-[#359A6F] font-medium hover:text-[#2a7d5a] transition-colors" style={{ fontSize: '12px' }}>
              View all notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Change Password Modal ─────────────────────────────────────────────────────
function ChangePasswordModal({ onClose }: { onClose: () => void }) {
  const [curPw,     setCurPw]     = useState('');
  const [newPw,     setNewPw]     = useState('');
  const [confPw,    setConfPw]    = useState('');
  const [showCur,   setShowCur]   = useState(false);
  const [showNew,   setShowNew]   = useState(false);
  const [showConf,  setShowConf]  = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [success,   setSuccess]   = useState(false);
  const [error,     setError]     = useState('');

  const pwStrength = newPw.length === 0 ? 0 : newPw.length < 6 ? 1 : newPw.length < 10 ? 2 : 3;
  const strengthLabel = ['', 'Weak', 'Moderate', 'Strong'][pwStrength];
  const strengthColor = ['', '#EF4444', '#F59E0B', '#359A6F'][pwStrength];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!curPw) { setError('Please enter your current password.'); return; }
    if (newPw.length < 6) { setError('New password must be at least 6 characters.'); return; }
    if (newPw !== confPw) { setError('New passwords do not match.'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 900);
  };

  return (
    // Glass backdrop
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.50)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#EBF5F0' }}>
              <Lock className="w-4 h-4" style={{ color: '#359A6F' }} />
            </div>
            <div>
              <h2 className="text-gray-900 font-bold" style={{ fontSize: '15px' }}>Change Password</h2>
              <p className="text-gray-400" style={{ fontSize: '11px' }}>Update your HRIS account credentials</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5">
          {success ? (
            <div className="py-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: '#EBF5F0' }}>
                <CheckCircle2 className="w-8 h-8" style={{ color: '#359A6F' }} />
              </div>
              <p className="text-gray-900 font-bold" style={{ fontSize: '15px' }}>Password Updated</p>
              <p className="text-gray-400 mt-1" style={{ fontSize: '12px' }}>Your password has been changed successfully.</p>
              <button
                onClick={onClose}
                className="mt-5 px-6 py-2.5 rounded-xl text-white hover:opacity-90"
                style={{ background: '#359A6F', fontSize: '13px', fontWeight: 500 }}
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600" style={{ fontSize: '12px' }}>
                  <AlertCircle className="w-4 h-4 shrink-0" /> {error}
                </div>
              )}

              {/* Current Password */}
              <div>
                <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>Current Password</label>
                <div className="relative">
                  <input
                    type={showCur ? 'text' : 'password'}
                    value={curPw}
                    onChange={e => setCurPw(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full px-4 py-2.5 pr-11 border border-gray-200 rounded-xl bg-gray-50 text-gray-800 focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 transition-all"
                    style={{ fontSize: '13px' }}
                  />
                  <button type="button" onClick={() => setShowCur(v => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showCur ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>New Password</label>
                <div className="relative">
                  <input
                    type={showNew ? 'text' : 'password'}
                    value={newPw}
                    onChange={e => setNewPw(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="w-full px-4 py-2.5 pr-11 border border-gray-200 rounded-xl bg-gray-50 text-gray-800 focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 transition-all"
                    style={{ fontSize: '13px' }}
                  />
                  <button type="button" onClick={() => setShowNew(v => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {newPw && (
                  <div className="mt-2 space-y-1">
                    <div className="flex gap-1">
                      {[1, 2, 3].map(lvl => (
                        <div key={lvl} className="flex-1 h-1 rounded-full transition-all" style={{ background: pwStrength >= lvl ? strengthColor : '#E5E7EB' }} />
                      ))}
                    </div>
                    <p style={{ fontSize: '10px', color: strengthColor, fontWeight: 600 }}>{strengthLabel}</p>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>Confirm New Password</label>
                <div className="relative">
                  <input
                    type={showConf ? 'text' : 'password'}
                    value={confPw}
                    onChange={e => setConfPw(e.target.value)}
                    placeholder="Repeat new password"
                    className="w-full px-4 py-2.5 pr-11 border border-gray-200 rounded-xl bg-gray-50 text-gray-800 focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 transition-all"
                    style={{ fontSize: '13px' }}
                  />
                  <button type="button" onClick={() => setShowConf(v => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showConf ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {confPw && newPw !== confPw && (
                  <p className="text-red-500 mt-1" style={{ fontSize: '10px' }}>Passwords do not match</p>
                )}
                {confPw && newPw === confPw && newPw.length >= 6 && (
                  <p className="mt-1 flex items-center gap-1" style={{ fontSize: '10px', color: '#359A6F' }}>
                    <CheckCircle2 className="w-3 h-3" /> Passwords match
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                  style={{ fontSize: '13px', fontWeight: 500 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2.5 rounded-xl text-white disabled:opacity-60 hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  style={{ background: '#359A6F', fontSize: '13px', fontWeight: 500 }}
                >
                  {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : null}
                  {loading ? 'Updating…' : 'Update Password'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Profile Dropdown ─────────────────────────────────────────────────────────
const THEME_OPTIONS: { value: Theme; label: string; icon: typeof Monitor }[] = [
  { value: 'system', label: 'System', icon: Monitor },
  { value: 'dark',   label: 'Dark',   icon: Moon },
  { value: 'light',  label: 'Light',  icon: Sun },
];

function ProfileDropdown() {
  const [open, setOpen]                 = useState(false);
  const [showChangePw, setShowChangePw] = useState(false);
  const { user, logout }                = useAuth();
  const { role }                        = useRole();
  const { theme, setTheme }             = useTheme();
  const navigate                        = useNavigate();
  const ref                             = useRef<HTMLDivElement>(null);
  const isEmployee                      = role === 'Employee';

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => { setOpen(false); logout(); navigate('/login'); };

  // ── RBAC: Profile & Change Password are Employee-only self-service features ──
  const menuItems = isEmployee
    ? [
        {
          icon: User,
          label: 'Profile',
          onClick: () => { setOpen(false); navigate('/employee/profile'); },
        },
        {
          icon: Lock,
          label: 'Change Password',
          onClick: () => { setOpen(false); setShowChangePw(true); },
        },
      ]
    : [];

  return (
    <>
      {/* Change Password Modal — guarded: Employee role only */}
      {isEmployee && showChangePw && (
        <ChangePasswordModal onClose={() => setShowChangePw(false)} />
      )}

      <div className="relative" ref={ref}>
        {/* Avatar Button */}
        <button
          onClick={() => setOpen(o => !o)}
          className={`flex items-center gap-2 px-2 py-1.5 rounded-xl transition-all duration-150 ${open ? 'bg-gray-100' : 'hover:bg-gray-100'}`}
          aria-label="Profile menu"
        >
          <div
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white shrink-0 transition-all ${open ? 'ring-2 ring-[#359A6F] ring-offset-2' : ''}`}
            style={{ background: '#359A6F', fontSize: '12px', fontWeight: 600 }}
          >
            {user?.initials ?? 'AB'}
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-gray-800 font-medium leading-none" style={{ fontSize: '12px' }}>{user?.name ?? 'Admin'}</p>
            <p className="text-gray-400 mt-0.5" style={{ fontSize: '10px' }}>{role}</p>
          </div>
          <ChevronDown className={`w-3.5 h-3.5 text-gray-400 hidden lg:block transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>

        {/* Dropdown */}
        {open && (
          <div className="absolute right-0 top-full mt-2.5 w-[260px] bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">

            {/* User Info Header */}
            <div className="px-4 py-4 bg-gradient-to-br from-[#0D1A12] to-[#1a3526]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold shrink-0" style={{ background: '#359A6F', fontSize: '14px' }}>
                  {user?.initials ?? 'AB'}
                </div>
                <div className="min-w-0">
                  <p className="text-white font-semibold truncate" style={{ fontSize: '13px' }}>{user?.name ?? 'Admin Buenaventura'}</p>
                  <p className="text-gray-400 truncate" style={{ fontSize: '11px' }}>{user?.email ?? 'admin@buenaventura.ph'}</p>
                  <span className="inline-flex items-center mt-1 px-2 py-0.5 rounded-full bg-[#359A6F]/25 text-[#5BB8A0]" style={{ fontSize: '10px', fontWeight: 500 }}>
                    {role}
                  </span>
                </div>
              </div>
            </div>

            {/* Profile & Change Password — Employee only; hidden for Admin / Manager / HR */}
            {menuItems.length > 0 && (
              <>
                <div className="py-1.5">
                  {menuItems.map(item => (
                    <button
                      key={item.label}
                      onClick={item.onClick}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition-colors text-left group"
                    >
                      <div className="w-7 h-7 rounded-lg bg-gray-100 group-hover:bg-[#EBF5F0] flex items-center justify-center transition-colors shrink-0">
                        <item.icon className="w-3.5 h-3.5 text-gray-500 group-hover:text-[#359A6F] transition-colors" />
                      </div>
                      <span style={{ fontSize: '13px' }}>{item.label}</span>
                    </button>
                  ))}
                </div>
                <div className="mx-4 border-t border-[#E5E7EB]" />
              </>
            )}

            {/* Appearance / Theme Switcher — available to all roles */}
            <div className="px-4 py-3">
              <p className="text-gray-400 uppercase tracking-widest mb-2" style={{ fontSize: '9px', fontWeight: 600 }}>Appearance</p>
              <div className="grid grid-cols-3 gap-1 bg-gray-100 rounded-xl p-1">
                {THEME_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setTheme(opt.value)}
                    className={`flex flex-col items-center gap-1 py-2 px-1 rounded-lg transition-all duration-150 ${
                      theme === opt.value ? 'bg-white shadow-sm text-[#359A6F]' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <opt.icon className="w-3.5 h-3.5" />
                    <span style={{ fontSize: '10px', fontWeight: theme === opt.value ? 600 : 400 }}>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mx-4 border-t border-[#E5E7EB]" />

            {/* Sign Out */}
            <div className="py-1.5 pb-2">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 transition-colors text-left group"
              >
                <div className="w-7 h-7 rounded-lg bg-red-50 group-hover:bg-red-100 flex items-center justify-center transition-colors shrink-0">
                  <LogOut className="w-3.5 h-3.5 text-red-500" />
                </div>
                <span style={{ fontSize: '13px', fontWeight: 500 }}>Sign Out</span>
              </button>
            </div>

          </div>
        )}
      </div>
    </>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────
export function Header() {
  const location = useLocation();
  const { toggle } = useSidebar();
  const { role } = useRole();
  const isEmployee = role === 'Employee';
  const meta = PAGE_META[location.pathname] ?? PAGE_META['/'];

  return (
    <header className="bg-white border-b border-gray-100 px-3 sm:px-5 h-14 sm:h-[68px] flex items-center justify-between shrink-0 gap-3">
      {/* Left: hamburger + title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={toggle}
          className="lg:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors shrink-0"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <h1 className="text-gray-900 leading-tight truncate" style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '-0.01em' }}>
            {meta.title}
          </h1>
          <p className="text-gray-400 mt-0.5 truncate hidden sm:block" style={{ fontSize: '12px', fontWeight: 400 }}>
            {meta.desc}
          </p>
        </div>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Date chip — hidden for Employee on mobile */}
        <div className="hidden md:flex items-center gap-1.5 text-gray-400 bg-gray-50 border border-gray-100 rounded-lg px-3 py-1.5" style={{ fontSize: '12px' }}>
          <Calendar className="w-3.5 h-3.5" />
          <span>Tue, April 14, 2026</span>
        </div>

        {/* Search bar — hidden for Employee role */}
        {!isEmployee && (
          <div className="relative hidden md:block">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search employees, requests..."
              className="pl-8 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg w-48 lg:w-52 focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/20"
              style={{ fontSize: '12px' }}
            />
          </div>
        )}

        {/* Notification Bell */}
        <NotificationBell />

        {/* Profile Dropdown */}
        <ProfileDropdown />
      </div>
    </header>
  );
}