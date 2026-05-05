import { useState, useRef } from 'react';
import {
  Building2, User, Mail, Phone, Briefcase, MapPin,
  Paperclip, Upload, X, CheckCircle2, Send, FileText,
  ChevronDown,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router';

const PRIMARY = '#359A6F';

const POSITIONS: { outlet: string; roles: string[] }[] = [
  { outlet: 'Maria Clara Restaurant', roles: ['Server', 'Head Server', 'Chef', 'Sous Chef', 'Host/Hostess', 'Cashier', 'Kitchen Staff'] },
  { outlet: 'Pool',                   roles: ['Lifeguard', 'Head Lifeguard', 'Pool Attendant', 'Aqua Instructor', 'Recreation Staff'] },
  { outlet: 'Café Buenaventura',      roles: ['Barista', 'Head Barista', 'Cashier', 'Café Attendant', 'Shift Supervisor'] },
  { outlet: 'Payag Grill',            roles: ['Grill Chef', 'Head Grill Chef', 'Server', 'Event Coordinator', 'Kitchen Staff', 'Cashier'] },
];

const ALL_POSITIONS = POSITIONS.flatMap(p => p.roles.map(r => `${p.outlet} — ${r}`));

function generateAppId() {
  const n = Math.floor(100 + Math.random() * 900);
  return `APP-2026-${n}`;
}

export function RecruitmentForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', address: '',
    position: '', outlet: '', message: '',
  });
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [appId, setAppId] = useState('');
  const [loading, setLoading] = useState(false);
  const [positionOpen, setPositionOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (incoming: FileList | null) => {
    if (!incoming) return;
    setFiles(prev => [...prev, ...Array.from(incoming)]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files);
  };

  const removeFile = (i: number) => setFiles(prev => prev.filter((_, idx) => idx !== i));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.position) return;
    setLoading(true);
    setTimeout(() => {
      const id = generateAppId();
      setAppId(id);
      setSubmitted(true);
      setLoading(false);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ background: '#F0F4F2' }}>
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5" style={{ background: '#EBF5F0' }}>
            <CheckCircle2 className="w-10 h-10" style={{ color: PRIMARY }} />
          </div>
          <h1 className="text-gray-900" style={{ fontSize: '22px', fontWeight: 700 }}>
            Application Submitted!
          </h1>
          <p className="text-gray-500 mt-3 leading-relaxed" style={{ fontSize: '14px' }}>
            Thank you for applying to <span className="font-semibold text-gray-700">Buenaventura Estate</span>.
            Your unique Applicant ID is:
          </p>

          {/* APP ID Banner */}
          <div className="mt-5 w-full rounded-2xl border-2 py-4 px-6" style={{ background: '#EBF5F0', borderColor: PRIMARY }}>
            <p className="text-gray-400 uppercase tracking-widest" style={{ fontSize: '10px', fontWeight: 600 }}>Applicant ID</p>
            <p className="font-black mt-1" style={{ fontSize: '28px', color: PRIMARY, letterSpacing: '-0.02em' }}>
              {appId}
            </p>
            <p className="text-gray-500 mt-1" style={{ fontSize: '11px' }}>
              Save this ID to track your application status.
            </p>
          </div>

          <div className="mt-3 w-full rounded-xl bg-gray-50 border border-gray-100 p-3 text-left space-y-1.5">
            <p className="text-gray-500" style={{ fontSize: '11px' }}>
              <span className="font-semibold text-gray-700">Position:</span> {form.position}
            </p>
            <p className="text-gray-500" style={{ fontSize: '11px' }}>
              <span className="font-semibold text-gray-700">Applicant:</span> {form.fullName}
            </p>
            <p className="text-gray-500" style={{ fontSize: '11px' }}>
              <span className="font-semibold text-gray-700">Status:</span>{' '}
              <span className="inline-flex items-center gap-1.5 rounded-full border font-semibold px-2 py-0.5"
                style={{ background: '#F9FAFB', color: '#374151', borderColor: '#E5E7EB', fontSize: '10px' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />
                Application Submitted
              </span>
            </p>
          </div>

          <div className="mt-6 w-full flex flex-col gap-2">
            <button
              onClick={() => navigate('/applicant-portal')}
              className="w-full py-3 rounded-xl text-white font-semibold"
              style={{ background: PRIMARY, fontSize: '13px' }}
            >
              Track My Application
            </button>
            <button
              onClick={() => { setSubmitted(false); setForm({ fullName:'', email:'', phone:'', address:'', position:'', outlet:'', message:'' }); setFiles([]); }}
              className="w-full py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
              style={{ fontSize: '13px' }}
            >
              Submit Another Application
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: '#F0F4F2' }}>
      {/* Page Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-3">
        <Link to="/login">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: PRIMARY }}>
          <Building2 className="w-5 h-5 text-white" />
        </div>
        </Link>
        <div>
          <p className="text-gray-900 font-bold" style={{ fontSize: '14px' }}>Buenaventura Estate</p>
          <p className="text-gray-400" style={{ fontSize: '11px' }}>Careers & Job Application</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Hero */}
        <div className="text-center mb-8">
          <h1 className="text-gray-900" style={{ fontSize: '28px', fontWeight: 800 }}>
            Join Our Team
          </h1>
          <p className="text-gray-500 mt-2" style={{ fontSize: '14px' }}>
            Apply for a position at Maria Clara Restaurant, Café Buenaventura, The Pool, or Payag Grill.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Personal Info Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: '#EBF5F0' }}>
                <User className="w-4 h-4" style={{ color: PRIMARY }} />
              </div>
              <h2 className="text-gray-800" style={{ fontSize: '14px', fontWeight: 600 }}>Personal Information</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>
                  Full Name <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={e => setForm(p => ({ ...p, fullName: e.target.value }))}
                    placeholder="e.g. Maria Santos"
                    required
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 bg-gray-50 text-gray-800"
                    style={{ fontSize: '13px' }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>
                  Email Address <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    placeholder="your@email.com"
                    required
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 bg-gray-50 text-gray-800"
                    style={{ fontSize: '13px' }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>
                  Mobile Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                    placeholder="09XX-XXX-XXXX"
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 bg-gray-50 text-gray-800"
                    style={{ fontSize: '13px' }}
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>
                  Home Address
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 absolute left-3 top-3.5 text-gray-400" />
                  <input
                    type="text"
                    value={form.address}
                    onChange={e => setForm(p => ({ ...p, address: e.target.value }))}
                    placeholder="City, Province"
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 bg-gray-50 text-gray-800"
                    style={{ fontSize: '13px' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Position Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: '#EFF6FF' }}>
                <Briefcase className="w-4 h-4 text-blue-500" />
              </div>
              <h2 className="text-gray-800" style={{ fontSize: '14px', fontWeight: 600 }}>Position Applied For</h2>
            </div>

            {/* Custom dropdown */}
            <div>
              <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>
                Select Position <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setPositionOpen(o => !o)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 border rounded-xl text-left transition-all ${
                    form.position
                      ? 'border-[#359A6F] bg-[#EBF5F0]/30 text-gray-800'
                      : 'border-gray-200 bg-gray-50 text-gray-400'
                  }`}
                  style={{ fontSize: '13px' }}
                >
                  <span>{form.position || 'Select position applied for…'}</span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${positionOpen ? 'rotate-180' : ''}`} />
                </button>

                {positionOpen && (
                  <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl shadow-xl border border-gray-100 z-20 overflow-hidden max-h-72 overflow-y-auto">
                    {POSITIONS.map(group => (
                      <div key={group.outlet}>
                        <div className="px-4 py-2 bg-gray-50 border-b border-gray-100 sticky top-0">
                          <p className="text-gray-500 uppercase tracking-wide" style={{ fontSize: '9px', fontWeight: 700 }}>
                            {group.outlet}
                          </p>
                        </div>
                        {group.roles.map(role => (
                          <button
                            key={role}
                            type="button"
                            onClick={() => {
                              setForm(p => ({ ...p, position: `${group.outlet} — ${role}`, outlet: group.outlet }));
                              setPositionOpen(false);
                            }}
                            className={`w-full text-left px-5 py-2.5 hover:bg-[#EBF5F0]/50 transition-colors ${
                              form.position === `${group.outlet} — ${role}` ? 'bg-[#EBF5F0] text-[#359A6F]' : 'text-gray-700'
                            }`}
                            style={{ fontSize: '13px' }}
                          >
                            {role}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>
                Cover Letter / Message (optional)
              </label>
              <textarea
                rows={4}
                value={form.message}
                onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                placeholder="Briefly describe your qualifications and interest in this role..."
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 bg-gray-50 text-gray-800 resize-none"
                style={{ fontSize: '13px' }}
              />
            </div>
          </div>

          {/* Document Upload Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: '#F5F3FF' }}>
                <Paperclip className="w-4 h-4 text-purple-500" />
              </div>
              <div>
                <h2 className="text-gray-800" style={{ fontSize: '14px', fontWeight: 600 }}>Upload Required Documents</h2>
                <p className="text-gray-400" style={{ fontSize: '11px' }}>Résumé, NBI Clearance, Certificates, IDs</p>
              </div>
            </div>

            {/* Dropzone */}
            <div
              onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className="border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer"
              style={{
                borderColor: isDragging ? PRIMARY : '#D1D5DB',
                background: isDragging ? '#EBF5F0' : '#FAFAFA',
              }}
              onClick={() => fileRef.current?.click()}
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3" style={{ background: isDragging ? '#EBF5F0' : '#F3F4F6' }}>
                <Upload className="w-6 h-6" style={{ color: isDragging ? PRIMARY : '#9CA3AF' }} />
              </div>
              <p className="text-gray-700" style={{ fontSize: '13px', fontWeight: 500 }}>
                Drag & drop files here
              </p>
              <p className="text-gray-400 mt-1" style={{ fontSize: '11px' }}>
                or click to browse · PDF, DOCX, JPG up to 10MB each
              </p>
              <button
                type="button"
                className="mt-4 px-5 py-2 rounded-xl text-white flex items-center gap-2 hover:opacity-90 transition-opacity"
                style={{ background: PRIMARY, fontSize: '12px', fontWeight: 500 }}
                onClick={e => { e.stopPropagation(); fileRef.current?.click(); }}
              >
                <Upload className="w-3.5 h-3.5" /> Browse Files
              </button>
              <input
                ref={fileRef}
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                className="hidden"
                onChange={e => handleFile(e.target.files)}
              />
            </div>

            {/* File list */}
            {files.length > 0 && (
              <div className="mt-4 space-y-2">
                {files.map((f, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#EFF6FF' }}>
                      <FileText className="w-4 h-4 text-blue-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-700 font-medium truncate" style={{ fontSize: '12px' }}>{f.name}</p>
                      <p className="text-gray-400" style={{ fontSize: '10px' }}>
                        {(f.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(i)}
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || !form.fullName || !form.email || !form.position}
            className="w-full py-4 rounded-2xl text-white flex items-center justify-center gap-2 transition-opacity disabled:opacity-60"
            style={{ background: PRIMARY, fontSize: '14px', fontWeight: 600 }}
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <><Send className="w-4 h-4" /> Submit Application</>
            )}
          </button>

          <p className="text-center text-gray-400" style={{ fontSize: '11px' }}>
            By submitting, you consent to Buenaventura Estate processing your application data.
          </p>
        </form>
      </div>
    </div>
  );
}
