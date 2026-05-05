import { useLocation, useNavigate } from 'react-router';
import {
  CheckCircle2, ArrowLeft, User, Mail, Phone, MapPin,
  Briefcase, Building2, Shield, FileText, Star,
  Sparkles, ChevronRight, Download,
} from 'lucide-react';
import { StatusBadge } from './StatusBadge';

const PRIMARY = '#359A6F';

const DEFAULT_STATE = {
  applicant: {
    id: 'APP-2026-906',
    name: 'Maria Santos',
    position: 'Head Barista',
    outlet: 'Café Buenaventura',
    submitted: 'Apr 10, 2026',
    documents: [
      { name: 'Resume_MaríaSantos.pdf', type: 'Résumé',      status: 'verified' },
      { name: 'NBI_Clearance.pdf',      type: 'NBI Clearance', status: 'verified' },
      { name: 'TrainingCertificate.pdf', type: 'Certificate',  status: 'verified' },
    ],
  },
  remarks: 'Excellent communication and barista technical skills. Strong culture fit for Café Buenaventura.',
  ratings: { communication: 5, technical: 5, attitude: 4, experience: 4, culture: 5 },
};

// Generate a deterministic employee ID from the app ID
function genEmpId(appId: string) {
  const num = appId.replace(/\D/g, '').slice(-3);
  return `EMP-${num.padStart(3, '0')}`;
}

export function HiredEmployeeProfile() {
  const location = useLocation();
  const navigate = useNavigate();
  const { applicant, remarks, ratings } = (location.state as typeof DEFAULT_STATE) ?? DEFAULT_STATE;

  const empId = genEmpId(applicant.id);
  const hireDate = 'April 28, 2026';
  const avgRating = Object.values(ratings as Record<string, number>).length > 0
    ? (Object.values(ratings as Record<string, number>).reduce((a, b) => a + b, 0) /
       Object.values(ratings as Record<string, number>).length).toFixed(1)
    : '—';

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* ── Header ── */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/ats/manager')}
          className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-gray-900" style={{ fontSize: '20px', fontWeight: 800 }}>New Employee Profile</h1>
          <p className="text-gray-400" style={{ fontSize: '12px' }}>
            Auto-generated from hire conversion · Applicant data migrated to HR database
          </p>
        </div>
      </div>

      {/* ── Conversion Success Banner ── */}
      <div
        className="rounded-2xl border-2 p-5 flex items-start gap-4"
        style={{ background: '#EBF5F0', borderColor: PRIMARY }}
      >
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
          style={{ background: PRIMARY }}
        >
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold" style={{ fontSize: '15px', color: '#065F46' }}>
            Hire Conversion Complete
          </p>
          <p className="mt-1 leading-relaxed" style={{ fontSize: '12px', color: '#065F46' }}>
            Applicant <strong>{applicant.name}</strong> ({applicant.id}) has been successfully converted to an official
            employee. All data — personal info, submitted documents, and interview evaluation — have been automatically
            migrated to the HR database.
          </p>
          <div className="flex items-center gap-3 mt-3 flex-wrap">
            <StatusBadge status="Hired" size="md" />
            <span className="text-gray-400" style={{ fontSize: '11px' }}>·</span>
            <span className="font-mono font-bold" style={{ fontSize: '13px', color: PRIMARY }}>{empId}</span>
            <span className="text-gray-400" style={{ fontSize: '11px' }}>·</span>
            <span className="text-gray-500" style={{ fontSize: '11px' }}>Effective {hireDate}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* ── Left: Employee Profile ── */}
        <div className="lg:col-span-2 space-y-4">

          {/* Hero */}
          <div
            className="relative rounded-2xl overflow-hidden p-5"
            style={{ background: 'linear-gradient(135deg, #0D1A12 0%, #1a3526 60%, #0D1A12 100%)' }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10" style={{ background: PRIMARY, transform: 'translate(40%,-40%)' }} />
            <div className="relative flex items-center gap-4 flex-wrap">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shrink-0"
                style={{ background: PRIMARY, fontSize: '20px', fontWeight: 700 }}
              >
                {applicant.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-white" style={{ fontSize: '20px', fontWeight: 700 }}>{applicant.name}</h2>
                <p className="mt-1" style={{ fontSize: '13px', color: '#5BB8A0', fontWeight: 500 }}>
                  {applicant.outlet} — {applicant.position}
                </p>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <span className="px-2.5 py-1 rounded-full bg-white/10 text-gray-300" style={{ fontSize: '10px', fontWeight: 500 }}>
                    Regular Employee
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-white font-mono" style={{ fontSize: '10px', fontWeight: 600, background: PRIMARY }}>
                    {empId}
                  </span>
                  <span className="text-gray-500" style={{ fontSize: '10px' }}>Hired {hireDate}</span>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-gray-400" style={{ fontSize: '10px' }}>Interview Score</p>
                <p className="font-black" style={{ fontSize: '24px', color: '#F59E0B', lineHeight: 1 }}>{avgRating}</p>
                <p className="text-gray-500" style={{ fontSize: '10px' }}>/5.0</p>
              </div>
            </div>
          </div>

          {/* Employee Info — Migrated from Applicant Portal */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: '#EBF5F0' }}>
                  <User className="w-4 h-4" style={{ color: PRIMARY }} />
                </div>
                <h2 className="text-gray-800" style={{ fontSize: '14px', fontWeight: 600 }}>Personal Information</h2>
              </div>
              <span
                className="flex items-center gap-1 px-2.5 py-1 rounded-full text-white"
                style={{ background: '#EBF5F0', color: PRIMARY, fontSize: '10px', fontWeight: 600 }}
              >
                <CheckCircle2 className="w-3 h-3" /> Auto-populated from ATS
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: User,      label: 'Full Name',   value: applicant.name },
                { icon: Briefcase, label: 'Position',    value: applicant.position },
                { icon: Building2, label: 'Outlet',      value: applicant.outlet },
                { icon: Mail,      label: 'Email',       value: applicant.name.toLowerCase().replace(' ', '.') + '@buenaventura.ph' },
                { icon: Phone,     label: 'Status',      value: 'Active Employee' },
                { icon: MapPin,    label: 'Start Date',  value: hireDate },
              ].map(f => (
                <div key={f.label}>
                  <label className="flex items-center gap-1.5 text-gray-400 mb-1" style={{ fontSize: '9px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    <f.icon className="w-3 h-3" /> {f.label}
                  </label>
                  <p className="text-gray-800 font-medium" style={{ fontSize: '13px' }}>{f.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stored Employee Documents */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: '#EFF6FF' }}>
                  <Shield className="w-4 h-4 text-blue-500" />
                </div>
                <h2 className="text-gray-800" style={{ fontSize: '14px', fontWeight: 600 }}>Stored Employee Documents</h2>
              </div>
              <span style={{ fontSize: '10px', color: '#6B7280' }}>Migrated from applicant submission</span>
            </div>

            <div className="space-y-2.5">
              {applicant.documents.map((doc: any) => (
                <div key={doc.name} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:bg-gray-50/60 transition-colors">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#EFF6FF' }}>
                    <FileText className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-800 font-medium truncate" style={{ fontSize: '12px' }}>{doc.name}</p>
                    <p className="text-gray-400" style={{ fontSize: '10px' }}>{doc.type}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className="px-2 py-0.5 rounded-full font-semibold"
                      style={{
                        fontSize: '9px',
                        background: doc.status === 'verified' ? '#ECFDF5' : '#FFF7ED',
                        color: doc.status === 'verified' ? '#065F46' : '#C2410C',
                      }}
                    >
                      {doc.status === 'verified' ? '✓ Verified' : 'Pending'}
                    </span>
                    <button className="p-1.5 rounded-lg border border-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right: Interview & Actions ── */}
        <div className="space-y-4">
          {/* Interview Evaluation Summary */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="text-gray-800 mb-4" style={{ fontSize: '13px', fontWeight: 600 }}>Interview Evaluation</h2>
            {[
              { label: 'Communication',   key: 'communication' },
              { label: 'Technical',       key: 'technical'     },
              { label: 'Attitude',        key: 'attitude'      },
              { label: 'Experience',      key: 'experience'    },
              { label: 'Culture Fit',     key: 'culture'       },
            ].map(c => {
              const val = (ratings as any)[c.key] ?? 0;
              return (
                <div key={c.key} className="mb-2">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-500" style={{ fontSize: '11px' }}>{c.label}</span>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map(i => (
                        <Star
                          key={i}
                          className="w-3 h-3"
                          fill={val >= i ? '#F59E0B' : 'none'}
                          style={{ color: val >= i ? '#F59E0B' : '#E5E7EB' }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="border-t border-gray-100 pt-3 mt-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-semibold" style={{ fontSize: '12px' }}>Overall Score</span>
                <span className="font-black" style={{ fontSize: '18px', color: PRIMARY }}>{avgRating}<span className="text-gray-400 font-normal" style={{ fontSize: '11px' }}>/5</span></span>
              </div>
            </div>
            {remarks && (
              <div className="mt-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                <p className="text-gray-400 uppercase tracking-wide mb-1" style={{ fontSize: '9px', fontWeight: 700 }}>Manager Remarks</p>
                <p className="text-gray-700 leading-relaxed" style={{ fontSize: '11px' }}>"{remarks}"</p>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="text-gray-800 mb-3" style={{ fontSize: '13px', fontWeight: 600 }}>Next Steps</h2>
            <div className="space-y-2">
              {[
                { label: 'Generate Employee ID Card', color: PRIMARY, bg: '#EBF5F0' },
                { label: 'Assign to Biometric System', color: '#3B82F6', bg: '#EFF6FF' },
                { label: 'Send Welcome Email', color: '#F59E0B', bg: '#FFF8EB' },
                { label: 'Schedule Onboarding', color: '#8B5CF6', bg: '#F5F3FF' },
              ].map(a => (
                <button
                  key={a.label}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all text-left group"
                >
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: a.bg }}>
                    <div className="w-2 h-2 rounded-full" style={{ background: a.color }} />
                  </div>
                  <span className="flex-1 text-gray-700" style={{ fontSize: '12px' }}>{a.label}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-500 transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* Back to pipeline */}
          <button
            onClick={() => navigate('/ats')}
            className="w-full py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
            style={{ fontSize: '13px', fontWeight: 500 }}
          >
            ← Back to ATS Pipeline
          </button>
        </div>
      </div>
    </div>
  );
}
