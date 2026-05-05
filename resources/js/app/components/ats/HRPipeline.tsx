import { useState, useRef } from 'react';
import {
  UserPlus, Calendar, ChevronRight, MoreHorizontal,
  Clock, Building2, Star, AlertCircle, CheckCircle2,
  Search, Filter, Users, ArrowRight,
} from 'lucide-react';
import { StatusBadge, ApplicationStatus } from './StatusBadge';
import { useNavigate } from 'react-router';

const PRIMARY = '#359A6F';

type KanbanStage = 'Sourced' | 'Screening' | 'Interviewing' | 'Offered' | 'Hired';

interface KanbanCard {
  id: string;
  name: string;
  role: string;
  outlet: string;
  stage: KanbanStage;
  nextActionDate: string;
  nextActionLabel: string;
  daysInStage: number;
  avatar: string;
  priority: 'High' | 'Normal' | 'Watch';
  status: ApplicationStatus;
}

const STAGE_CONFIG: Record<KanbanStage, {
  label: string; color: string; bg: string; border: string; count: number;
}> = {
  Sourced:      { label: 'Sourced',      color: '#6B7280', bg: '#F9FAFB', border: '#E5E7EB', count: 0 },
  Screening:    { label: 'Screening',    color: '#3B82F6', bg: '#EFF6FF', border: '#BFDBFE', count: 0 },
  Interviewing: { label: 'Interviewing', color: '#8B5CF6', bg: '#F5F3FF', border: '#DDD6FE', count: 0 },
  Offered:      { label: 'Offered',      color: '#F59E0B', bg: '#FFF7ED', border: '#FED7AA', count: 0 },
  Hired:        { label: 'Hired',        color: '#059669', bg: '#ECFDF5', border: '#A7F3D0', count: 0 },
};

const STAGES: KanbanStage[] = ['Sourced', 'Screening', 'Interviewing', 'Offered', 'Hired'];

const INITIAL_CARDS: KanbanCard[] = [
  {
    id: 'APP-2026-901', name: 'Ana Villanueva',  role: 'Head Barista',       outlet: 'Café Buenaventura',
    stage: 'Sourced',      nextActionDate: 'Apr 15', nextActionLabel: 'Initial screening', daysInStage: 2,
    avatar: 'AV', priority: 'Normal', status: 'Application Submitted',
  },
  {
    id: 'APP-2026-902', name: 'Bong Reyes',       role: 'Sous Chef',           outlet: 'Maria Clara R&R',
    stage: 'Sourced',      nextActionDate: 'Apr 15', nextActionLabel: 'Document check',     daysInStage: 1,
    avatar: 'BR', priority: 'Normal', status: 'Application Submitted',
  },
  {
    id: 'APP-2026-001', name: 'Pedro Garcia',     role: 'Server',              outlet: 'Maria Clara R&R',
    stage: 'Screening',    nextActionDate: 'Apr 16', nextActionLabel: 'Requirements review', daysInStage: 3,
    avatar: 'PG', priority: 'High',   status: 'Under Review',
  },
  {
    id: 'APP-2026-412', name: 'Reyes Dizon',      role: 'Lifeguard',           outlet: 'The Pool',
    stage: 'Screening',    nextActionDate: 'Apr 17', nextActionLabel: 'Cert. verification',  daysInStage: 4,
    avatar: 'RD', priority: 'Watch',  status: 'Missing Requirements',
  },
  {
    id: 'APP-2026-903', name: 'Cora Magtanggol',  role: 'Events Coordinator',  outlet: 'Payag Grill',
    stage: 'Screening',    nextActionDate: 'Apr 17', nextActionLabel: 'HR phone screen',      daysInStage: 2,
    avatar: 'CM', priority: 'Normal', status: 'Under Review',
  },
  {
    id: 'APP-2026-906', name: 'Maria Santos',     role: 'Head Barista',        outlet: 'Café Buenaventura',
    stage: 'Interviewing', nextActionDate: 'Apr 18', nextActionLabel: 'GM interview',         daysInStage: 2,
    avatar: 'MS', priority: 'High',   status: 'For Interview',
  },
  {
    id: 'APP-2026-904', name: 'Luis Evangelista', role: 'Grill Chef',          outlet: 'Payag Grill',
    stage: 'Interviewing', nextActionDate: 'Apr 19', nextActionLabel: 'Panel interview',       daysInStage: 1,
    avatar: 'LE', priority: 'Normal', status: 'For Interview',
  },
  {
    id: 'APP-2026-905', name: 'Donna Salazar',    role: 'Host/Hostess',        outlet: 'Maria Clara R&R',
    stage: 'Offered',      nextActionDate: 'Apr 20', nextActionLabel: 'Await acceptance',      daysInStage: 1,
    avatar: 'DS', priority: 'High',   status: 'For Interview',
  },
  {
    id: 'APP-2026-800', name: 'Ricky Manaog',     role: 'Kitchen Staff',       outlet: 'Maria Clara R&R',
    stage: 'Hired',        nextActionDate: 'May 1',  nextActionLabel: 'Onboarding',            daysInStage: 0,
    avatar: 'RM', priority: 'Normal', status: 'Hired',
  },
  {
    id: 'APP-2026-801', name: 'Joy Tabunda',      role: 'Barista',             outlet: 'Café Buenaventura',
    stage: 'Hired',        nextActionDate: 'May 5',  nextActionLabel: 'Onboarding',            daysInStage: 0,
    avatar: 'JT', priority: 'Normal', status: 'Hired',
  },
];

const PRIORITY_STYLE: Record<KanbanCard['priority'], { dot: string; label: string }> = {
  High:   { dot: '#EF4444', label: 'High'   },
  Normal: { dot: '#9CA3AF', label: 'Normal' },
  Watch:  { dot: '#F97316', label: 'Watch'  },
};

export function HRPipeline() {
  const navigate = useNavigate();
  const [cards, setCards] = useState<KanbanCard[]>(INITIAL_CARDS);
  const [search, setSearch] = useState('');
  const [dragging, setDragging] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<KanbanStage | null>(null);
  const dragCard = useRef<KanbanCard | null>(null);

  const filtered = cards.filter(c => {
    const q = search.toLowerCase();
    return !q || c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q) || c.id.toLowerCase().includes(q);
  });

  const columnCards = (stage: KanbanStage) => filtered.filter(c => c.stage === stage);

  // ── Drag handlers ──────────────────────────────────────────────────────────
  const onDragStart = (card: KanbanCard) => {
    setDragging(card.id);
    dragCard.current = card;
  };

  const onDragOver = (e: React.DragEvent, stage: KanbanStage) => {
    e.preventDefault();
    setDragOver(stage);
  };

  const onDrop = (stage: KanbanStage) => {
    if (!dragCard.current) return;
    const stageStatusMap: Record<KanbanStage, ApplicationStatus> = {
      Sourced:      'Application Submitted',
      Screening:    'Under Review',
      Interviewing: 'For Interview',
      Offered:      'For Interview',
      Hired:        'Hired',
    };
    setCards(prev => prev.map(c =>
      c.id === dragCard.current!.id
        ? { ...c, stage, status: stageStatusMap[stage], daysInStage: 0 }
        : c
    ));
    setDragging(null);
    setDragOver(null);
    dragCard.current = null;
  };

  const onDragEnd = () => {
    setDragging(null);
    setDragOver(null);
    dragCard.current = null;
  };

  const stageCount = (stage: KanbanStage) => filtered.filter(c => c.stage === stage).length;

  return (
    <div className="space-y-4">
      {/* ── Header ── */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-gray-900" style={{ fontSize: '20px', fontWeight: 800 }}>ATS Pipeline</h1>
          <p className="text-gray-400 mt-0.5" style={{ fontSize: '12px' }}>
            Drag cards between columns to update applicant stages
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search applicants…"
              className="pl-9 pr-4 py-2 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
              style={{ fontSize: '12px', width: '200px' }}
            />
          </div>
          <button
            onClick={() => navigate('/ats/manager')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-white hover:opacity-90"
            style={{ background: PRIMARY, fontSize: '12px', fontWeight: 500 }}
          >
            <Users className="w-3.5 h-3.5" /> Interview Eval.
          </button>
        </div>
      </div>

      {/* ── Pipeline Summary ── */}
      <div className="flex items-center gap-2 flex-wrap">
        {STAGES.map((stage, i) => {
          const cfg = STAGE_CONFIG[stage];
          const count = stageCount(stage);
          return (
            <div key={stage} className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border" style={{ background: cfg.bg, borderColor: cfg.border }}>
                <span style={{ fontSize: '11px', fontWeight: 600, color: cfg.color }}>{stage}</span>
                <span className="px-1.5 py-0.5 rounded-full text-white font-bold" style={{ fontSize: '10px', background: cfg.color }}>{count}</span>
              </div>
              {i < STAGES.length - 1 && <ArrowRight className="w-3 h-3 text-gray-300 shrink-0" />}
            </div>
          );
        })}
        <span className="ml-auto text-gray-400" style={{ fontSize: '11px' }}>{filtered.length} total</span>
      </div>

      {/* ── Kanban Board ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-start">
        {STAGES.map(stage => {
          const cfg = STAGE_CONFIG[stage];
          const stageCards = columnCards(stage);
          const isOver = dragOver === stage;

          return (
            <div
              key={stage}
              onDragOver={e => onDragOver(e, stage)}
              onDrop={() => onDrop(stage)}
              className="rounded-2xl border-2 transition-all duration-150 min-h-[200px]"
              style={{
                background: isOver ? cfg.bg : '#F8FAFB',
                borderColor: isOver ? cfg.color : '#E5E7EB',
              }}
            >
              {/* Column header */}
              <div className="px-3 pt-3 pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: cfg.color }} />
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#374151' }}>{stage}</span>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded-full font-bold"
                    style={{ fontSize: '10px', background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}
                  >
                    {stageCards.length}
                  </span>
                </div>
              </div>

              {/* Cards */}
              <div className="px-2 pb-3 space-y-2">
                {stageCards.map(card => {
                  const pri = PRIORITY_STYLE[card.priority];
                  const isDragging = dragging === card.id;
                  return (
                    <div
                      key={card.id}
                      draggable
                      onDragStart={() => onDragStart(card)}
                      onDragEnd={onDragEnd}
                      className="bg-white rounded-xl border p-3 cursor-grab active:cursor-grabbing transition-all hover:shadow-md"
                      style={{
                        borderColor: '#E5E7EB',
                        opacity: isDragging ? 0.4 : 1,
                        boxShadow: isDragging ? 'none' : undefined,
                      }}
                    >
                      {/* Card header */}
                      <div className="flex items-start justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2 min-w-0">
                          <div
                            className="w-7 h-7 rounded-full flex items-center justify-center text-white shrink-0"
                            style={{ background: PRIMARY, fontSize: '9px', fontWeight: 700 }}
                          >
                            {card.avatar}
                          </div>
                          <div className="min-w-0">
                            <p className="text-gray-800 font-semibold truncate" style={{ fontSize: '12px' }}>{card.name}</p>
                            <p className="text-gray-400 truncate" style={{ fontSize: '10px' }}>{card.role}</p>
                          </div>
                        </div>
                        <div className="w-2 h-2 rounded-full shrink-0 mt-1" style={{ background: pri.dot }} title={`Priority: ${pri.label}`} />
                      </div>

                      {/* Outlet */}
                      <div className="flex items-center gap-1.5 mb-2">
                        <Building2 className="w-3 h-3 text-gray-300 shrink-0" />
                        <span className="text-gray-400 truncate" style={{ fontSize: '10px' }}>{card.outlet}</span>
                      </div>

                      {/* Status badge */}
                      <div className="mb-2.5">
                        <StatusBadge status={card.status} size="sm" />
                      </div>

                      {/* Divider */}
                      <div className="border-t border-gray-100 pt-2 mt-2">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3 h-3 text-gray-300 shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-gray-500 truncate" style={{ fontSize: '9px' }}>
                              {card.nextActionLabel}
                            </p>
                            <p style={{ fontSize: '10px', fontWeight: 600, color: card.priority === 'High' ? '#EF4444' : '#374151' }}>
                              {card.nextActionDate}
                            </p>
                          </div>
                          {card.daysInStage > 3 && (
                            <span className="shrink-0 bg-orange-50 text-orange-500 px-1.5 py-0.5 rounded" style={{ fontSize: '9px', fontWeight: 600 }}>
                              {card.daysInStage}d
                            </span>
                          )}
                        </div>
                      </div>

                      {/* App ID */}
                      <p className="text-gray-300 mt-1.5 font-mono" style={{ fontSize: '9px' }}>{card.id}</p>

                      {/* Forward to Eval button (Interviewing stage) */}
                      {card.stage === 'Interviewing' && (
                        <button
                          onClick={() => navigate('/ats/manager', { state: {
                            applicant: { id: card.id, name: card.name, position: card.role, outlet: card.outlet, submitted: card.nextActionDate, documents: [] }
                          }})}
                          className="mt-2 w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg border-2 transition-colors hover:bg-purple-50"
                          style={{ borderColor: '#8B5CF6', color: '#8B5CF6', fontSize: '9px', fontWeight: 700 }}
                        >
                          Evaluate <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  );
                })}

                {/* Empty state */}
                {stageCards.length === 0 && (
                  <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center">
                    <p className="text-gray-300" style={{ fontSize: '10px' }}>Drop cards here</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
