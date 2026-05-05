import { useState } from 'react';
import { Save, RotateCcw, Trophy, CheckCircle2, AlertCircle, Sliders, Shield, Bell } from 'lucide-react';

const PRIMARY = '#359A6F';

type Tab = 'general' | 'dss' | 'notifications';

interface CriterionWeight {
  key: string;
  label: string;
  description: string;
  weight: number;
  color: string;
}

const DEFAULT_WEIGHTS: CriterionWeight[] = [
  { key: 'attendance',   label: 'Attendance',         description: 'Punctuality, absences, tardiness records',          weight: 30, color: PRIMARY    },
  { key: 'performance',  label: 'Performance',         description: 'Job performance rating from supervisor evaluation', weight: 30, color: '#3B82F6'  },
  { key: 'peer_review',  label: 'Peer Review',         description: 'Feedback and rating from team members',            weight: 15, color: '#8B5CF6'  },
  { key: 'teamwork',     label: 'Teamwork',            description: 'Collaboration and cross-functional participation',  weight: 15, color: '#F59E0B'  },
  { key: 'compliance',   label: 'Compliance',          description: 'Adherence to policies, rules, and regulations',    weight: 10, color: '#EC4899'  },
];

export function SystemSettings() {
  const [tab, setTab] = useState<Tab>('dss');
  const [weights, setWeights] = useState<CriterionWeight[]>(DEFAULT_WEIGHTS);
  const [saved, setSaved] = useState(false);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [autoCompute, setAutoCompute] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [eomDay, setEomDay] = useState('last');

  const total = weights.reduce((s, w) => s + w.weight, 0);
  const isValid = total === 100;

  const updateWeight = (key: string, val: number) => {
    setWeights(prev => prev.map(w => w.key === key ? { ...w, weight: val } : w));
  };

  const handleSave = () => {
    if (!isValid) return;
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => setWeights(DEFAULT_WEIGHTS);

  const TABS: { key: Tab; label: string; icon: React.ElementType }[] = [
    { key: 'general',       label: 'General',           icon: Shield    },
    { key: 'dss',           label: 'DSS Configuration', icon: Trophy    },
    { key: 'notifications', label: 'Notifications',     icon: Bell      },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div>
        <h1 className="text-gray-900" style={{ fontSize: '20px', fontWeight: 800 }}>System Settings</h1>
        <p className="text-gray-400 mt-0.5" style={{ fontSize: '12px' }}>
          Configure DSS weightings, automation rules, and system-wide preferences
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100">
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-5 py-3.5 transition-all ${
                tab === t.key ? 'border-b-2 text-white' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
              style={tab === t.key ? { borderBottomColor: PRIMARY, color: PRIMARY, background: '#EBF5F0' } : {}}
            >
              <t.icon className="w-4 h-4" />
              <span style={{ fontSize: '13px', fontWeight: tab === t.key ? 600 : 400 }}>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="p-6">

          {/* ── GENERAL TAB ── */}
          {tab === 'general' && (
            <div className="space-y-5">
              <div>
                <h2 className="text-gray-800 mb-4" style={{ fontSize: '15px', fontWeight: 600 }}>General Configuration</h2>
                <div className="space-y-4">
                  {[
                    { label: 'Organization Name',       value: 'Buenaventura Estate',   readOnly: true  },
                    { label: 'System Version',          value: 'HRIS v2.6.0 · DSS-enabled', readOnly: true },
                    { label: 'Default Timezone',        value: 'Asia/Manila (GMT+8)',    readOnly: false },
                    { label: 'Payroll Cutoff (1st)',    value: 'April 15, 2026',         readOnly: false },
                    { label: 'Payroll Cutoff (2nd)',    value: 'April 30, 2026',         readOnly: false },
                  ].map(f => (
                    <div key={f.label} className="grid grid-cols-3 gap-4 items-center">
                      <label className="text-gray-600" style={{ fontSize: '12px', fontWeight: 500 }}>{f.label}</label>
                      <input
                        defaultValue={f.value}
                        readOnly={f.readOnly}
                        className={`col-span-2 px-3 py-2 border rounded-xl text-gray-700 focus:outline-none focus:border-[#359A6F] ${f.readOnly ? 'bg-gray-50 text-gray-400 border-gray-100' : 'border-gray-200 bg-white'}`}
                        style={{ fontSize: '12px' }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex gap-2">
                <button
                  className="px-5 py-2.5 rounded-xl text-white hover:opacity-90"
                  style={{ background: PRIMARY, fontSize: '13px', fontWeight: 500 }}
                >
                  <Save className="w-3.5 h-3.5 inline mr-1.5" />
                  Save Settings
                </button>
              </div>
            </div>
          )}

          {/* ── DSS CONFIGURATION TAB ── */}
          {tab === 'dss' && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h2 className="text-gray-800" style={{ fontSize: '15px', fontWeight: 700 }}>
                    DSS Configuration — Employee of the Month
                  </h2>
                  <p className="text-gray-400 mt-1" style={{ fontSize: '12px' }}>
                    Adjust the weighted criteria used to calculate the monthly employee ranking. All weights must sum to exactly 100%.
                  </p>
                </div>

                {/* Total indicator */}
                <div
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-2"
                  style={{
                    background: isValid ? '#EBF5F0' : '#FEF2F2',
                    borderColor: isValid ? PRIMARY : '#EF4444',
                  }}
                >
                  {isValid
                    ? <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: PRIMARY }} />
                    : <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                  }
                  <div>
                    <p style={{ fontSize: '18px', fontWeight: 800, color: isValid ? PRIMARY : '#EF4444', lineHeight: 1 }}>
                      {total}%
                    </p>
                    <p style={{ fontSize: '9px', color: isValid ? '#065F46' : '#991B1B', fontWeight: 600 }}>
                      {isValid ? 'VALID · READY TO SAVE' : `${total > 100 ? 'OVER' : 'UNDER'} BY ${Math.abs(100 - total)}%`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Sliders */}
              <div className="space-y-5">
                {weights.map(w => (
                  <div key={w.key}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="text-gray-800 font-semibold" style={{ fontSize: '13px' }}>{w.label}</p>
                        <p className="text-gray-400" style={{ fontSize: '11px' }}>{w.description}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={w.weight}
                          onChange={e => updateWeight(w.key, Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))}
                          className="w-16 text-center border border-gray-200 rounded-lg py-1.5 text-gray-800 focus:outline-none focus:border-[#359A6F] font-bold"
                          style={{ fontSize: '14px' }}
                        />
                        <span className="text-gray-400" style={{ fontSize: '13px' }}>%</span>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-150"
                          style={{ width: `${w.weight}%`, background: w.color }}
                        />
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={w.weight}
                        onChange={e => updateWeight(w.key, parseInt(e.target.value))}
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-gray-300" style={{ fontSize: '9px' }}>0%</span>
                      <span className="text-gray-300" style={{ fontSize: '9px' }}>100%</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stacked weight preview */}
              <div>
                <p className="text-gray-500 mb-2" style={{ fontSize: '11px', fontWeight: 500 }}>Weight Distribution Preview</p>
                <div className="flex h-4 rounded-full overflow-hidden gap-0.5">
                  {weights.map(w => (
                    <div
                      key={w.key}
                      className="h-full transition-all duration-200"
                      style={{ width: `${w.weight}%`, background: w.color, minWidth: w.weight > 0 ? '2px' : '0' }}
                      title={`${w.label}: ${w.weight}%`}
                    />
                  ))}
                  {total < 100 && (
                    <div className="h-full bg-gray-200" style={{ width: `${100 - total}%` }} />
                  )}
                </div>
                <div className="flex flex-wrap gap-3 mt-2">
                  {weights.map(w => (
                    <div key={w.key} className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ background: w.color }} />
                      <span className="text-gray-500" style={{ fontSize: '10px' }}>{w.label}: <span className="font-semibold">{w.weight}%</span></span>
                    </div>
                  ))}
                </div>
              </div>

              {/* EoM Settings */}
              <div className="bg-gray-50 rounded-xl border border-gray-100 p-4">
                <p className="text-gray-700 mb-3" style={{ fontSize: '12px', fontWeight: 600 }}>EoM Computation Schedule</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-500 mb-1.5" style={{ fontSize: '11px', fontWeight: 500 }}>Compute On</label>
                    <select
                      value={eomDay}
                      onChange={e => setEomDay(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white text-gray-700 focus:outline-none focus:border-[#359A6F]"
                      style={{ fontSize: '12px' }}
                    >
                      <option value="last">Last day of month</option>
                      <option value="25">25th of each month</option>
                      <option value="28">28th of each month</option>
                      <option value="manual">Manual trigger only</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1.5" style={{ fontSize: '11px', fontWeight: 500 }}>Auto-publish Result</label>
                    <div
                      className="flex items-center gap-3 h-[38px] cursor-pointer"
                      onClick={() => setAutoCompute(v => !v)}
                    >
                      <div
                        className="relative w-11 h-6 rounded-full transition-all duration-200"
                        style={{ background: autoCompute ? PRIMARY : '#D1D5DB' }}
                      >
                        <div
                          className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200"
                          style={{ transform: autoCompute ? 'translateX(20px)' : 'translateX(0px)' }}
                        />
                      </div>
                      <span className="text-gray-700" style={{ fontSize: '12px', fontWeight: autoCompute ? 600 : 400 }}>
                        {autoCompute ? 'Enabled' : 'Disabled'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Save/Reset */}
              {saved && (
                <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: '#EBF5F0', border: '1px solid #A7F3D0' }}>
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: PRIMARY }} />
                  <p style={{ fontSize: '12px', color: '#065F46', fontWeight: 500 }}>DSS configuration saved successfully.</p>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSave}
                  disabled={!isValid}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white disabled:opacity-50 hover:opacity-90"
                  style={{ background: PRIMARY, fontSize: '13px', fontWeight: 500 }}
                >
                  <Save className="w-4 h-4" /> Save DSS Configuration
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50"
                  style={{ fontSize: '13px' }}
                >
                  <RotateCcw className="w-4 h-4" /> Reset to Default
                </button>
              </div>
            </div>
          )}

          {/* ── NOTIFICATIONS TAB ── */}
          {tab === 'notifications' && (
            <div className="space-y-5">
              <h2 className="text-gray-800" style={{ fontSize: '15px', fontWeight: 600 }}>Notification Settings</h2>
              <div className="space-y-4">
                {[
                  { label: 'Email Alerts',       sub: 'Receive system notifications via email',         value: emailAlerts, set: setEmailAlerts },
                  { label: 'Auto-Compute Payroll', sub: 'Automatically compute payroll on cutoff dates', value: autoCompute, set: setAutoCompute },
                  { label: 'SMS Alerts',          sub: 'Send SMS for urgent HR notifications',           value: smsAlerts,   set: setSmsAlerts   },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between p-4 rounded-xl border border-gray-100">
                    <div>
                      <p className="text-gray-800 font-medium" style={{ fontSize: '13px' }}>{item.label}</p>
                      <p className="text-gray-400 mt-0.5" style={{ fontSize: '11px' }}>{item.sub}</p>
                    </div>
                    <div
                      className="relative w-11 h-6 rounded-full transition-all duration-200 cursor-pointer shrink-0"
                      style={{ background: item.value ? PRIMARY : '#D1D5DB' }}
                      onClick={() => item.set(v => !v)}
                    >
                      <div
                        className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200"
                        style={{ transform: item.value ? 'translateX(20px)' : 'translateX(0px)' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white hover:opacity-90"
                style={{ background: PRIMARY, fontSize: '13px', fontWeight: 500 }}
              >
                <Save className="w-4 h-4" /> Save Preferences
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
