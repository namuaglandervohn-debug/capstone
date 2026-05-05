import { useState } from 'react';
import {
  ArrowLeft, User, Mail, Phone, MapPin, Building2, Briefcase,
  Shield, Lock, Eye, EyeOff, Save, CheckCircle2, Clock,
  Calendar, TrendingUp, Edit3, Camera,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { JUAN, juanMonthlySummary } from '../../data/juanData';

const PRIMARY = '#359A6F';

// ─── Password Change Form ─────────────────────────────────────────────────────
function PasswordChangePanel() {
  const [current, setCurrent]   = useState('');
  const [newPw,   setNewPw]     = useState('');
  const [confirm, setConfirm]   = useState('');
  const [showPw,  setShowPw]    = useState(false);
  const [saved,   setSaved]     = useState(false);

  const strong  = newPw.length >= 8 && /[A-Z]/.test(newPw) && /\d/.test(newPw);
  const match   = newPw === confirm && confirm.length > 0;
  const canSave = current.length > 0 && strong && match;

  const handleSave = () => { if (canSave) { setSaved(true); setTimeout(() => setSaved(false), 3000); } };

  const strength = !newPw ? 0
    : newPw.length < 6 ? 1
    : newPw.length < 8 ? 2
    : strong ? 4 : 3;
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColor = ['', '#EF4444', '#F59E0B', '#3B82F6', PRIMARY];

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background:'#EBF5F0' }}>
          <Lock className="w-4 h-4" style={{ color:PRIMARY }} />
        </div>
        <div>
          <h2 className="text-gray-800" style={{ fontSize:'14px', fontWeight:600 }}>Change Password</h2>
          <p className="text-gray-400" style={{ fontSize:'11px' }}>Update your account credentials</p>
        </div>
      </div>

      {saved && (
        <div className="mb-4 flex items-center gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-100">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <p className="text-emerald-700" style={{ fontSize:'12px', fontWeight:500 }}>Password updated successfully.</p>
        </div>
      )}

      <div className="space-y-3.5">
        {/* Current Password */}
        <div>
          <label className="block text-gray-700 mb-1.5" style={{ fontSize:'12px', fontWeight:500 }}>Current Password</label>
          <div className="relative">
            <input
              type={showPw ? 'text' : 'password'}
              value={current}
              onChange={e => setCurrent(e.target.value)}
              placeholder="Enter current password"
              className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 pr-10 text-gray-700 focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/15 transition-all"
              style={{ fontSize:'13px' }}
            />
            <button type="button" onClick={() => setShowPw(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* New Password */}
        <div>
          <label className="block text-gray-700 mb-1.5" style={{ fontSize:'12px', fontWeight:500 }}>New Password</label>
          <input
            type={showPw ? 'text' : 'password'}
            value={newPw}
            onChange={e => setNewPw(e.target.value)}
            placeholder="Min. 8 chars, 1 uppercase, 1 number"
            className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-700 focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/15 transition-all"
            style={{ fontSize:'13px' }}
          />
          {/* Strength bar */}
          {newPw && (
            <div className="mt-2">
              <div className="flex gap-1 mb-1">
                {[1,2,3,4].map(i => (
                  <div key={i} className="flex-1 h-1 rounded-full transition-all" style={{ background: i <= strength ? strengthColor[strength] : '#E5E7EB' }} />
                ))}
              </div>
              <p style={{ fontSize:'10px', color: strengthColor[strength], fontWeight:500 }}>{strengthLabel[strength]}</p>
            </div>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-gray-700 mb-1.5" style={{ fontSize:'12px', fontWeight:500 }}>Confirm New Password</label>
          <input
            type={showPw ? 'text' : 'password'}
            value={confirm}
            onChange={e => setConfirm(e.target.value)}
            placeholder="Re-enter new password"
            className={`w-full border rounded-xl px-3.5 py-2.5 text-gray-700 focus:outline-none focus:ring-2 transition-all ${
              confirm && !match ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : 'border-gray-200 focus:border-[#359A6F] focus:ring-[#359A6F]/15'
            }`}
            style={{ fontSize:'13px' }}
          />
          {confirm && !match && <p className="text-red-400 mt-1" style={{ fontSize:'10px' }}>Passwords do not match</p>}
          {confirm && match  && <p className="mt-1 flex items-center gap-1" style={{ fontSize:'10px', color:PRIMARY }}><CheckCircle2 className="w-3 h-3" /> Passwords match</p>}
        </div>

        <button
          onClick={handleSave}
          disabled={!canSave}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white transition-all"
          style={{ background: canSave ? PRIMARY : '#D1D5DB', fontSize:'13px', fontWeight:500, cursor: canSave ? 'pointer' : 'not-allowed' }}
        >
          <Save className="w-3.5 h-3.5" /> Update Password
        </button>
      </div>
    </div>
  );
}

// ─── Profile Settings Page ────────────────────────────────────────────────────
export function ProfileSettings() {
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);

  const summary = juanMonthlySummary;

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {/* ── Back + Title ── */}
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/employee')} className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-gray-900" style={{ fontSize:'18px', fontWeight:700 }}>My Profile & Settings</h1>
          <p className="text-gray-400 mt-0.5" style={{ fontSize:'12px' }}>
            {JUAN.name} · {JUAN.id} ·{' '}
            <span className="font-medium text-gray-600">{JUAN.outlet} - {JUAN.position}</span>
          </p>
        </div>
      </div>

      {/* ── Profile Hero Card ── */}
      <div className="relative rounded-2xl overflow-hidden" style={{ background:'linear-gradient(135deg,#0D1A12 0%,#1a3526 60%,#0D1A12 100%)' }}>
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10" style={{ background:PRIMARY, transform:'translate(40%,-40%)' }} />
        <div className="relative p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          {/* Avatar with camera button */}
          <div className="relative shrink-0">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg" style={{ background:PRIMARY, fontSize:'22px' }}>JD</div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow border border-gray-100">
              <Camera className="w-3.5 h-3.5" style={{ color:PRIMARY }} />
            </button>
          </div>

          {/* Info — no gamification chips */}
          <div className="flex-1 min-w-0">
            <h2 className="text-white" style={{ fontSize:'20px', fontWeight:700 }}>{JUAN.name}</h2>
            <p className="mt-1" style={{ fontSize:'13px', fontWeight:500, color:'#5BB8A0' }}>
              {JUAN.outlet} - {JUAN.position}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="flex items-center gap-1.5 text-gray-400" style={{ fontSize:'12px' }}>
                <Building2 className="w-3.5 h-3.5" /> {JUAN.outlet}
              </span>
              <span className="text-gray-600">·</span>
              <span className="flex items-center gap-1.5 text-gray-400" style={{ fontSize:'12px' }}>
                <Calendar className="w-3.5 h-3.5" /> Joined {JUAN.joinDate}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-2.5 py-1 rounded-full bg-[#359A6F]/25 text-[#5BB8A0]" style={{ fontSize:'10px', fontWeight:600 }}>
                {JUAN.employmentType}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 text-gray-300" style={{ fontSize:'10px', fontWeight:500 }}>
                {JUAN.department}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Content Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Left: Personal Info + Gov IDs + Password */}
        <div className="lg:col-span-2 space-y-4">
          {/* Personal Info */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background:'#EBF5F0' }}>
                  <User className="w-4 h-4" style={{ color:PRIMARY }} />
                </div>
                <h2 className="text-gray-800" style={{ fontSize:'14px', fontWeight:600 }}>Personal Information</h2>
              </div>
              <button
                onClick={() => setEditMode(e => !e)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${editMode ? 'border-[#359A6F] text-[#359A6F] bg-[#EBF5F0]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
              >
                <Edit3 className="w-3 h-3" /> {editMode ? 'Editing…' : 'Edit'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon:User,      label:'Full Name',        value:JUAN.name,     field:'name'     },
                { icon:Mail,      label:'Email Address',    value:JUAN.email,    field:'email'    },
                { icon:Phone,     label:'Mobile Number',    value:JUAN.phone,    field:'phone'    },
                { icon:MapPin,    label:'Home Address',     value:JUAN.address,  field:'address'  },
                { icon:Building2, label:'Outlet',           value:JUAN.outlet,   field:'outlet'   },
                { icon:Briefcase, label:'Position',         value:JUAN.position, field:'position' },
              ].map(f => (
                <div key={f.label}>
                  <label className="flex items-center gap-1.5 text-gray-400 mb-1.5" style={{ fontSize:'10px', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em' }}>
                    <f.icon className="w-3 h-3" /> {f.label}
                  </label>
                  {editMode && !['Outlet','Position'].includes(f.label) ? (
                    <input
                      defaultValue={f.value}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/15 transition-all"
                      style={{ fontSize:'12px' }}
                    />
                  ) : f.label === 'Outlet' && editMode ? (
                    <select
                      defaultValue={f.value}
                      className="w-full border-2 border-[#359A6F]/30 rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:border-[#359A6F] bg-[#EBF5F0]/30 transition-all"
                      style={{ fontSize:'12px' }}
                    >
                      <option value="Maria Clara Restaurant &amp; Resort">Maria Clara Restaurant &amp; Resort</option>
                      <option value="Café Buenaventura">Café Buenaventura</option>
                      <option value="Payag Grill and Folk House">Payag Grill and Folk House</option>
                    </select>
                  ) : (
                    <p className="text-gray-700" style={{ fontSize:'13px', fontWeight:500 }}>{f.value}</p>
                  )}
                </div>
              ))}
            </div>

            {editMode && (
              <div className="flex gap-2 mt-5">
                <button onClick={() => setEditMode(false)} className="flex-1 border border-gray-200 text-gray-600 rounded-xl py-2.5 hover:bg-gray-50 transition-colors" style={{ fontSize:'13px', fontWeight:500 }}>Cancel</button>
                <button onClick={() => setEditMode(false)} className="flex-1 text-white rounded-xl py-2.5 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity" style={{ background:PRIMARY, fontSize:'13px', fontWeight:500 }}>
                  <Save className="w-3.5 h-3.5" /> Save Changes
                </button>
              </div>
            )}
          </div>

          {/* Government IDs */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background:'#EFF6FF' }}>
                <Shield className="w-4 h-4 text-blue-500" />
              </div>
              <h2 className="text-gray-800" style={{ fontSize:'14px', fontWeight:600 }}>Government IDs & Statutory</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label:'SSS Number',   value:JUAN.sss         },
                { label:'PhilHealth',   value:JUAN.philhealth  },
                { label:'Pag-IBIG',     value:JUAN.pagibig     },
                { label:'TIN',          value:JUAN.tin         },
              ].map(id => (
                <div key={id.label} className="bg-gray-50 rounded-xl p-3">
                  <p className="text-gray-400 mb-1" style={{ fontSize:'9px', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em' }}>{id.label}</p>
                  <p className="text-gray-800 font-mono" style={{ fontSize:'12px', fontWeight:600 }}>{id.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Password Change */}
          <PasswordChangePanel />
        </div>

        {/* Right: Attendance Summary only */}
        <div className="space-y-4">
          {/* Monthly Attendance Summary */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-gray-800" style={{ fontSize:'14px', fontWeight:600 }}>Attendance Summary</h2>
              <span className="text-gray-400 bg-gray-50 rounded-lg px-2 py-1" style={{ fontSize:'10px' }}>{summary.month}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label:'Present',    value:summary.daysPresent,        color:'text-emerald-600', bg:'#EBF5F0', icon:CheckCircle2 },
                { label:'Late',       value:summary.daysLate,           color:'text-amber-600',   bg:'#FFF8EB', icon:Clock        },
                { label:'On Leave',   value:summary.daysOnLeave,        color:'text-blue-600',    bg:'#EFF6FF', icon:Calendar     },
                { label:'OT Hours',   value:summary.totalOTHours+'h',   color:'text-purple-600',  bg:'#F5F3FF', icon:TrendingUp   },
              ].map(s => (
                <div key={s.label} className="rounded-xl p-3 flex items-center gap-2.5" style={{ background:s.bg }}>
                  <s.icon className={`w-4 h-4 shrink-0 ${s.color}`} />
                  <div>
                    <p className={`font-bold ${s.color}`} style={{ fontSize:'16px', lineHeight:1 }}>{s.value}</p>
                    <p className="text-gray-500" style={{ fontSize:'10px' }}>{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="flex justify-between">
                <span className="text-gray-500" style={{ fontSize:'11px' }}>Total Tardiness</span>
                <span className="text-amber-600 font-semibold" style={{ fontSize:'11px' }}>{summary.totalTardiness} min</span>
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-gray-500" style={{ fontSize:'11px' }}>Regular Hours (MTD)</span>
                <span className="text-gray-700 font-semibold" style={{ fontSize:'11px' }}>{summary.totalRegHours}h</span>
              </div>
            </div>
          </div>

          {/* Quick Links to HR Tools */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h2 className="text-gray-800 mb-3" style={{ fontSize:'14px', fontWeight:600 }}>Files</h2>
            <div className="space-y-2">
              {[
                { label:'DTR Form',     sub:'Daily Time Record',      path:'/employee/dtr',          color:'#0EA5E9', bg:'#F0F9FF' },
                { label:'SALN',         sub:'Assets & Liabilities',   path:'/employee/saln',         color:'#10B981', bg:'#ECFDF5' },
                { label:'Certificates', sub:'Service & Training',     path:'/employee/certificates', color:'#F59E0B', bg:'#FFFBEB' },
                { label:'PDS Module',   sub:'Personal Data Sheet',    path:'/employee/pds',          color:'#8B5CF6', bg:'#F5F3FF' },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.path}
                  className="flex items-center gap-3 p-2.5 rounded-xl border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all group"
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background:item.bg }}>
                    <div className="w-2 h-2 rounded-full" style={{ background:item.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-700 font-medium" style={{ fontSize:'12px' }}>{item.label}</p>
                    <p className="text-gray-400" style={{ fontSize:'10px' }}>{item.sub}</p>
                  </div>
                  <ArrowLeft className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-500 rotate-180 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}