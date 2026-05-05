import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import {
  Star, CheckCircle2, XCircle, ArrowLeft, User,
  Briefcase, Building2, MessageSquare, Send, ChevronRight,
} from 'lucide-react';
import { StatusBadge } from './StatusBadge';

const PRIMARY = '#359A6F';

const CRITERIA = [
  { key: 'communication',  label: 'Communication Skills' },
  { key: 'technical',      label: 'Technical Competency' },
  { key: 'attitude',       label: 'Work Attitude & Values' },
  { key: 'experience',     label: 'Relevant Experience' },
  { key: 'culture',        label: 'Culture Fit' },
];

// Default demo applicant if not passed via navigation state
const DEFAULT_APPLICANT = {
  id: 'APP-2026-906',
  name: 'Maria Santos',
  position: 'Head Barista',
  outlet: 'Café Buenaventura',
  submitted: 'Apr 10, 2026',
  status: 'For Interview' as const,
  requirementsComplete: true,
  qualifiedForInterview: true,
  documents: [
    { name: 'Resume_MaríaSantos.pdf', type: 'Résumé', status: 'verified' as const },
    { name: 'NBI_Clearance.pdf', type: 'NBI Clearance', status: 'verified' as const },
    { name: 'TrainingCertificate.pdf', type: 'Certificate', status: 'verified' as const },
  ],
};

// ─── Star Rating ─────────────────────────────────────────────────────────────
function StarRating({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(i => (
        <button
          key={i}
          type="button"
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(i)}
          className="transition-transform hover:scale-110"
        >
          <Star
            className="w-5 h-5"
            fill={(hover || value) >= i ? '#F59E0B' : 'none'}
            style={{ color: (hover || value) >= i ? '#F59E0B' : '#D1D5DB' }}
          />
        </button>
      ))}
      <span className="text-gray-500 ml-1" style={{ fontSize: '11px' }}>
        {value > 0 ? `${value}/5` : 'Not rated'}
      </span>
    </div>
  );
}

// ─── Manager Evaluation Page ──────────────────────────────────────────────────
export function ManagerEvaluation() {
  const navigate = useNavigate();
  const location = useLocation();
  const applicant = (location.state as any)?.applicant ?? DEFAULT_APPLICANT;

  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [remarks, setRemarks] = useState('');
  const [decision, setDecision] = useState<'Hired' | 'Not Qualified' | null>(null);
  const [confirmOpen, setConfirmOpen] = useState<'Hired' | 'Not Qualified' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const avgRating = Object.values(ratings).length > 0
    ? (Object.values(ratings).reduce((a, b) => a + b, 0) / Object.values(ratings).length).toFixed(1)
    : '—';

  const handleDecision = (d: 'Hired' | 'Not Qualified') => {
    setConfirmOpen(d);
  };

  const confirmDecision = () => {
    setDecision(confirmOpen);
    setConfirmOpen(null);
    if (confirmOpen === 'Hired') {
      setTimeout(() => navigate('/ats/hired', { state: { applicant, remarks, ratings } }), 400);
    } else {
      setSubmitted(true);
    }
  };

  if (submitted && decision === 'Not Qualified') {
    return (
      <div className="max-w-md mx-auto py-12 px-4 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: '#FEF2F2' }}>
          <XCircle className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="text-gray-900" style={{ fontSize: '18px', fontWeight: 700 }}>Decision Recorded</h2>
        <p className="text-gray-500 mt-2" style={{ fontSize: '13px' }}>
          <span className="font-semibold text-gray-700">{applicant.name}</span> has been marked as{' '}
          <StatusBadge status="Not Qualified" />.
        </p>
        <p className="text-gray-400 mt-2" style={{ fontSize: '12px' }}>
          HR will notify the applicant of this outcome.
        </p>
        <button
          onClick={() => navigate('/ats')}
          className="mt-6 px-6 py-2.5 rounded-xl text-white hover:opacity-90 transition-opacity"
          style={{ background: PRIMARY, fontSize: '13px', fontWeight: 500 }}
        >
          Back to ATS Pipeline
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* ── Header ── */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/ats')}
          className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-gray-900" style={{ fontSize: '20px', fontWeight: 800 }}>Interview Evaluation</h1>
          <p className="text-gray-400" style={{ fontSize: '12px' }}>
            Complete the evaluation form and submit a hiring decision
          </p>
        </div>
      </div>

      {/* ── Applicant Summary ── */}
      <div
        className="relative rounded-2xl overflow-hidden p-5"
        style={{ background: 'linear-gradient(135deg, #0D1A12 0%, #1a3526 60%, #0D1A12 100%)' }}
      >
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10" style={{ background: PRIMARY, transform: 'translate(40%,-40%)' }} />
        <div className="relative flex items-center gap-4 flex-wrap">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0"
            style={{ background: PRIMARY, fontSize: '18px', fontWeight: 700 }}
          >
            {applicant.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-white" style={{ fontSize: '18px', fontWeight: 700 }}>{applicant.name}</h2>
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <span className="flex items-center gap-1 text-gray-400" style={{ fontSize: '12px' }}>
                <Briefcase className="w-3.5 h-3.5" /> {applicant.position}
              </span>
              <span className="text-gray-600">·</span>
              <span className="flex items-center gap-1 text-gray-400" style={{ fontSize: '12px' }}>
                <Building2 className="w-3.5 h-3.5" /> {applicant.outlet}
              </span>
              <span className="text-gray-600">·</span>
              <span className="text-gray-400 font-mono" style={{ fontSize: '11px' }}>{applicant.id}</span>
            </div>
          </div>
          <StatusBadge status="For Interview" size="lg" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* ── Evaluation Criteria ── */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-gray-800" style={{ fontSize: '14px', fontWeight: 600 }}>Interview Evaluation</h2>
              <div className="bg-gray-50 rounded-xl px-3 py-1.5 flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-gray-700 font-bold" style={{ fontSize: '13px' }}>{avgRating}</span>
                <span className="text-gray-400" style={{ fontSize: '11px' }}>avg</span>
              </div>
            </div>

            <div className="space-y-5">
              {CRITERIA.map(c => (
                <div key={c.key}>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-gray-700" style={{ fontSize: '13px', fontWeight: 500 }}>
                      {c.label}
                    </label>
                  </div>
                  <StarRating
                    value={ratings[c.key] ?? 0}
                    onChange={v => setRatings(prev => ({ ...prev, [c.key]: v }))}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Remarks */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-4 h-4 text-gray-500" />
              <h2 className="text-gray-800" style={{ fontSize: '14px', fontWeight: 600 }}>Evaluator Remarks</h2>
            </div>
            <textarea
              rows={4}
              value={remarks}
              onChange={e => setRemarks(e.target.value)}
              placeholder="Summarize the interview outcome, candidate strengths, and areas of concern..."
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 resize-none"
              style={{ fontSize: '13px' }}
            />
          </div>
        </div>

        {/* ── Submit Decision ── */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-gray-800 mb-1" style={{ fontSize: '14px', fontWeight: 600 }}>Submit Decision</h2>
            <p className="text-gray-400 mb-5" style={{ fontSize: '11px' }}>
              This action will update the applicant's status system-wide.
            </p>

            {/* Evaluation summary */}
            <div className="bg-gray-50 rounded-xl p-4 mb-5 space-y-2">
              <p className="text-gray-500 uppercase tracking-wide" style={{ fontSize: '9px', fontWeight: 700 }}>Evaluation Summary</p>
              {CRITERIA.map(c => (
                <div key={c.key} className="flex items-center justify-between">
                  <span className="text-gray-600" style={{ fontSize: '11px' }}>{c.label}</span>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map(i => (
                      <Star
                        key={i}
                        className="w-3 h-3"
                        fill={(ratings[c.key] ?? 0) >= i ? '#F59E0B' : 'none'}
                        style={{ color: (ratings[c.key] ?? 0) >= i ? '#F59E0B' : '#E5E7EB' }}
                      />
                    ))}
                  </div>
                </div>
              ))}
              <div className="border-t border-gray-200 pt-2 flex items-center justify-between">
                <span className="text-gray-700 font-semibold" style={{ fontSize: '11px' }}>Average Score</span>
                <span className="font-bold" style={{ fontSize: '13px', color: PRIMARY }}>{avgRating} / 5</span>
              </div>
            </div>

            {/* Decision buttons */}
            <div className="space-y-3">
              <button
                onClick={() => handleDecision('Hired')}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white transition-all hover:opacity-90 active:scale-[0.98]"
                style={{ background: PRIMARY, fontSize: '14px', fontWeight: 700 }}
              >
                <CheckCircle2 className="w-4 h-4" />
                Hired
              </button>
              <button
                onClick={() => handleDecision('Not Qualified')}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white transition-all hover:opacity-90 active:scale-[0.98]"
                style={{ background: '#EF4444', fontSize: '14px', fontWeight: 700 }}
              >
                <XCircle className="w-4 h-4" />
                Not Qualified
              </button>
            </div>
          </div>

          {/* Applicant documents */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="text-gray-800 mb-3" style={{ fontSize: '13px', fontWeight: 600 }}>Uploaded Documents</h2>
            <div className="space-y-2">
              {applicant.documents?.map((d: any) => (
                <div key={d.name} className="flex items-center gap-2.5 p-2.5 rounded-lg bg-gray-50">
                  <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                    <User className="w-3.5 h-3.5 text-blue-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-700 font-medium truncate" style={{ fontSize: '11px' }}>{d.type}</p>
                    <span
                      className="px-1.5 py-0.5 rounded-full"
                      style={{
                        fontSize: '9px', fontWeight: 600,
                        background: d.status === 'verified' ? '#ECFDF5' : '#FFF7ED',
                        color: d.status === 'verified' ? '#065F46' : '#C2410C',
                      }}
                    >
                      {d.status === 'verified' ? 'Verified' : 'Pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Confirm Dialog ── */}
      {confirmOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: confirmOpen === 'Hired' ? '#EBF5F0' : '#FEF2F2' }}
            >
              {confirmOpen === 'Hired'
                ? <CheckCircle2 className="w-7 h-7" style={{ color: PRIMARY }} />
                : <XCircle className="w-7 h-7 text-red-500" />
              }
            </div>
            <h3 className="text-gray-900 text-center" style={{ fontSize: '16px', fontWeight: 700 }}>
              Confirm Decision: {confirmOpen}
            </h3>
            <p className="text-gray-500 text-center mt-2" style={{ fontSize: '13px' }}>
              You are about to mark <span className="font-semibold text-gray-700">{applicant.name}</span> as{' '}
              <StatusBadge status={confirmOpen} size="sm" />.{' '}
              {confirmOpen === 'Hired' ? 'This will generate an employee profile.' : 'This cannot be undone.'}
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setConfirmOpen(null)}
                className="flex-1 border border-gray-200 text-gray-600 rounded-xl py-2.5 hover:bg-gray-50 transition-colors"
                style={{ fontSize: '13px', fontWeight: 500 }}
              >
                Cancel
              </button>
              <button
                onClick={confirmDecision}
                className="flex-1 text-white rounded-xl py-2.5 hover:opacity-90 transition-opacity"
                style={{
                  background: confirmOpen === 'Hired' ? PRIMARY : '#EF4444',
                  fontSize: '13px', fontWeight: 600,
                }}
              >
                Confirm {confirmOpen}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
