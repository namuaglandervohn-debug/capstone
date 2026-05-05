import { useState } from 'react';
import {
  Lock, Search, Download, Eye, Filter, Upload,
  FileText, Shield, Award, Users, ChevronDown, Plus,
} from 'lucide-react';
import { employees } from '../../data/mockData';

const PRIMARY = '#359A6F';

type DocCategory = 'Benefits' | 'Recruitment' | 'Contracts' | 'Compliance' | 'Training';

const CAT_STYLE: Record<DocCategory, { bg: string; text: string; border: string }> = {
  Benefits:    { bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE' },
  Recruitment: { bg: '#F5F3FF', text: '#6D28D9', border: '#DDD6FE' },
  Contracts:   { bg: '#ECFDF5', text: '#065F46', border: '#A7F3D0' },
  Compliance:  { bg: '#FFF7ED', text: '#C2410C', border: '#FED7AA' },
  Training:    { bg: '#FDF4FF', text: '#86198F', border: '#F0ABFC' },
};

interface DocRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  outlet: string;
  category: DocCategory;
  fileName: string;
  uploadDate: string;
  uploadedBy: string;
  digitized: boolean;
  secure: boolean;
}

// Generate mock document records
const MOCK_DOCS: DocRecord[] = [
  ...employees.slice(0, 10).flatMap((e, i) => {
    const cats: DocCategory[] = ['Contracts', 'Benefits', 'Recruitment', 'Training', 'Compliance'];
    return cats.slice(0, 2 + (i % 3)).map((cat, j) => ({
      id: `DOC-${String(i * 5 + j + 1).padStart(4, '0')}`,
      employeeId: e.id,
      employeeName: e.name,
      outlet: e.outlet,
      category: cat,
      fileName: `${cat}_${e.id}_2026.pdf`,
      uploadDate: `2026-0${(j % 4) + 1}-${String((i % 20) + 5).padStart(2, '0')}`,
      uploadedBy: 'Ana Reyes (HR Officer)',
      digitized: Math.random() > 0.25,
      secure: Math.random() > 0.3,
    }));
  }),
  // Add some recruitment docs
  { id: 'DOC-0101', employeeId: 'APP-2026-906', employeeName: 'Maria Santos',  outlet: 'Café Buenaventura', category: 'Recruitment', fileName: 'Resume_MaríaSantos.pdf',    uploadDate: '2026-04-10', uploadedBy: 'System (ATS)', digitized: true,  secure: true  },
  { id: 'DOC-0102', employeeId: 'APP-2026-001', employeeName: 'Pedro Garcia',   outlet: 'Maria Clara Restaurant & Resort', category: 'Recruitment', fileName: 'Resume_PedroGarcia.pdf',    uploadDate: '2026-04-08', uploadedBy: 'System (ATS)', digitized: true,  secure: true  },
  { id: 'DOC-0103', employeeId: 'APP-2026-412', employeeName: 'Reyes Dizon',    outlet: 'Pool',              category: 'Recruitment', fileName: 'NBI_ReyesDizon.pdf',           uploadDate: '2026-04-09', uploadedBy: 'System (ATS)', digitized: false, secure: true  },
];

function CategoryTag({ category }: { category: DocCategory }) {
  const s = CAT_STYLE[category];
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-semibold"
      style={{ fontSize: '9px', background: s.bg, color: s.text, borderColor: s.border }}
    >
      {category === 'Benefits'    && <Shield  className="w-2.5 h-2.5" />}
      {category === 'Recruitment' && <Users   className="w-2.5 h-2.5" />}
      {category === 'Contracts'   && <FileText className="w-2.5 h-2.5" />}
      {category === 'Compliance'  && <Award   className="w-2.5 h-2.5" />}
      {category === 'Training'    && <Award   className="w-2.5 h-2.5" />}
      {category}
    </span>
  );
}

export function HRDocuments() {
  const [search, setSearch]     = useState('');
  const [catFilter, setCatFilter] = useState<DocCategory | ''>('');
  const [outletFilter, setOutletFilter] = useState('');

  const filtered = MOCK_DOCS.filter(d => {
    const q = search.toLowerCase();
    return (
      (!q || d.employeeName.toLowerCase().includes(q) || d.fileName.toLowerCase().includes(q) || d.id.toLowerCase().includes(q)) &&
      (!catFilter || d.category === catFilter) &&
      (!outletFilter || d.outlet === outletFilter)
    );
  });

  const catCounts = (Object.keys(CAT_STYLE) as DocCategory[]).reduce((acc, c) => {
    acc[c] = MOCK_DOCS.filter(d => d.category === c).length;
    return acc;
  }, {} as Record<DocCategory, number>);

  return (
    <div className="space-y-5 max-w-6xl mx-auto">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-gray-900" style={{ fontSize: '20px', fontWeight: 800 }}>HR Documents</h1>
          <p className="text-gray-400 mt-0.5" style={{ fontSize: '12px' }}>
            Centralized records management — digitized paper files across all outlets
          </p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white hover:opacity-90"
          style={{ background: PRIMARY, fontSize: '13px', fontWeight: 500 }}
        >
          <Upload className="w-4 h-4" /> Upload Document
        </button>
      </div>

      {/* Category Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {(Object.keys(CAT_STYLE) as DocCategory[]).map(cat => {
          const s = CAT_STYLE[cat];
          return (
            <button
              key={cat}
              onClick={() => setCatFilter(catFilter === cat ? '' : cat)}
              className="bg-white rounded-xl border p-3 text-left transition-all hover:shadow-md"
              style={{
                borderColor: catFilter === cat ? s.text : '#F3F4F6',
                outline: catFilter === cat ? `2px solid ${s.text}` : 'none',
                outlineOffset: '2px',
              }}
            >
              <p className="font-bold" style={{ fontSize: '20px', color: s.text }}>{catCounts[cat]}</p>
              <p className="text-gray-500 mt-0.5" style={{ fontSize: '10px' }}>{cat}</p>
            </button>
          );
        })}
      </div>

      {/* ── Centralized Records Table ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Table header */}
        <div className="px-5 py-4 border-b border-gray-50">
          <h2 className="text-gray-800" style={{ fontSize: '14px', fontWeight: 700 }}>Centralized Records</h2>
          <p className="text-gray-400 mt-0.5" style={{ fontSize: '11px' }}>
            {filtered.length} of {MOCK_DOCS.length} documents · Includes digitized paper records
          </p>
        </div>

        {/* Filters */}
        <div className="px-5 py-3 border-b border-gray-50 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-48">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search employee, file name, ID…"
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
              style={{ fontSize: '12px' }}
            />
          </div>
          <select
            value={catFilter}
            onChange={e => setCatFilter(e.target.value as DocCategory | '')}
            className="px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
            style={{ fontSize: '12px' }}
          >
            <option value="">All Categories</option>
            {(Object.keys(CAT_STYLE) as DocCategory[]).map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            value={outletFilter}
            onChange={e => setOutletFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
            style={{ fontSize: '12px' }}
          >
            <option value="">All Outlets</option>
            <option value="Maria Clara Restaurant & Resort">Maria Clara R&R</option>
            <option value="Café Buenaventura">Café Buenaventura</option>
            <option value="Payag Grill">Payag Grill</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px]" style={{ fontSize: '12px' }}>
            <thead>
              <tr className="border-b border-gray-50 bg-gray-50/50">
                {['Employee', 'File Name', 'Category', 'Upload Date', 'Uploaded By', 'Digitized', 'Access', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-gray-400 uppercase tracking-wide whitespace-nowrap" style={{ fontSize: '9px', fontWeight: 700 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(doc => (
                <tr key={doc.id} className="hover:bg-gray-50/60 transition-colors">
                  {/* Employee */}
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white shrink-0"
                        style={{ background: PRIMARY, fontSize: '9px', fontWeight: 700 }}
                      >
                        {doc.employeeName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-gray-800 font-medium" style={{ fontSize: '12px' }}>{doc.employeeName}</p>
                        <p className="text-gray-400 font-mono" style={{ fontSize: '9px' }}>{doc.employeeId}</p>
                      </div>
                    </div>
                  </td>

                  {/* File Name */}
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                        <FileText className="w-3.5 h-3.5 text-blue-500" />
                      </div>
                      <span className="text-gray-700 truncate max-w-[140px]" style={{ fontSize: '11px' }}>{doc.fileName}</span>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-4 py-3.5">
                    <CategoryTag category={doc.category} />
                  </td>

                  {/* Upload Date */}
                  <td className="px-4 py-3.5 text-gray-500">{doc.uploadDate}</td>

                  {/* Uploaded By */}
                  <td className="px-4 py-3.5 text-gray-500" style={{ fontSize: '11px' }}>{doc.uploadedBy}</td>

                  {/* Digitized */}
                  <td className="px-4 py-3.5">
                    <span
                      className="px-2 py-0.5 rounded-full font-semibold"
                      style={{
                        fontSize: '9px',
                        background: doc.digitized ? '#ECFDF5' : '#FFF7ED',
                        color: doc.digitized ? '#065F46' : '#C2410C',
                      }}
                    >
                      {doc.digitized ? '✓ Digital' : '📄 Paper'}
                    </span>
                  </td>

                  {/* Secure Access */}
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1">
                      <Lock
                        className="w-3.5 h-3.5"
                        style={{ color: doc.secure ? PRIMARY : '#9CA3AF' }}
                      />
                      <span style={{ fontSize: '10px', color: doc.secure ? PRIMARY : '#9CA3AF' }}>
                        {doc.secure ? 'Secured' : 'Open'}
                      </span>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <button
                        className="p-1.5 rounded-lg border border-gray-100 text-gray-400 hover:text-blue-500 hover:border-blue-200 hover:bg-blue-50 transition-colors"
                        title="Preview"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        className="p-1.5 rounded-lg border border-gray-100 text-gray-400 hover:text-green-600 hover:border-green-200 hover:bg-green-50 transition-colors"
                        title="Download"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <FileText className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400" style={{ fontSize: '13px' }}>No documents match the current filters.</p>
          </div>
        )}

        <div className="px-5 py-3 border-t border-gray-50 bg-gray-50/50">
          <p className="text-gray-400" style={{ fontSize: '11px' }}>
            Total: <span className="font-semibold text-gray-700">{MOCK_DOCS.length} documents</span> ·
            Digitized: <span className="font-semibold text-gray-700">{MOCK_DOCS.filter(d => d.digitized).length}</span> ·
            Secured: <span className="font-semibold" style={{ color: PRIMARY }}>{MOCK_DOCS.filter(d => d.secure).length}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
