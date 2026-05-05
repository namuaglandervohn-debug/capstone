import { useState } from 'react';
import {
  ChevronRight, ChevronDown, Folder, FolderOpen,
  FileCode, FileText, FileCog, Copy, CheckCircle2,
  Info, AlertCircle, Search, X,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
type NodeKind = 'folder' | 'file' | 'info';
interface TreeNode {
  name:      string;
  kind:      NodeKind;
  ext?:      'tsx' | 'ts' | 'css' | 'json' | 'php' | 'js' | 'blade';
  note?:     string;
  tag?:      'new' | 'edit' | 'skip' | 'ref';
  path?:     string;
  children?: TreeNode[];
  open?:     boolean;
}

// ─── Color maps ───────────────────────────────────────────────────────────────
const EXT_COLOR: Record<string, string> = {
  tsx:   '#61AFEF',
  ts:    '#4EC9B0',
  css:   '#CE9178',
  json:  '#DCDCAA',
  php:   '#C586C0',
  js:    '#D7BA7D',
  blade: '#4EC9B0',
};
const TAG_STYLE: Record<string, { bg: string; text: string; label: string }> = {
  new:  { bg: '#1A3A22', text: '#4ADE80', label: '● NEW'    },
  edit: { bg: '#1E2D3D', text: '#60A5FA', label: '✎ EDIT'   },
  skip: { bg: '#2D2014', text: '#FCA5A5', label: '✗ SKIP'   },
  ref:  { bg: '#2A1E38', text: '#C084FC', label: '⌗ REF'    },
};

// ─── Full Laravel file tree ───────────────────────────────────────────────────
const TREE: TreeNode[] = [
  {
    name: 'CAPSTONEPROJECT', kind: 'folder', open: true,
    children: [
      {
        name: 'app', kind: 'folder',
        note: 'Laravel PHP backend — do not touch for frontend',
        children: [
          { name: 'Http/Controllers', kind: 'folder',
            note: 'Create API controllers here for later',
            children: [
              { name: 'AuthController.php',       kind: 'file', ext: 'php', tag: 'ref', note: 'Handle login/logout API' },
              { name: 'EmployeeController.php',   kind: 'file', ext: 'php', tag: 'ref', note: 'CRUD for employees'       },
              { name: 'AttendanceController.php', kind: 'file', ext: 'php', tag: 'ref', note: 'Biometric sync endpoint'  },
              { name: 'RequestController.php',    kind: 'file', ext: 'php', tag: 'ref', note: 'Leave/OT/UT workflows'    },
              { name: 'PayrollController.php',    kind: 'file', ext: 'php', tag: 'ref', note: 'Payroll computation'      },
              { name: 'DSSController.php',        kind: 'file', ext: 'php', tag: 'ref', note: 'EoM leaderboard endpoint' },
            ]
          },
          { name: 'Models', kind: 'folder',
            children: [
              { name: 'User.php',       kind: 'file', ext: 'php', tag: 'ref' },
              { name: 'Employee.php',   kind: 'file', ext: 'php', tag: 'ref' },
              { name: 'Attendance.php', kind: 'file', ext: 'php', tag: 'ref' },
              { name: 'Request.php',    kind: 'file', ext: 'php', tag: 'ref' },
              { name: 'Payroll.php',    kind: 'file', ext: 'php', tag: 'ref' },
            ]
          },
        ]
      },
      { name: 'bootstrap', kind: 'folder', note: 'Leave untouched' },
      { name: 'config',    kind: 'folder', note: 'Leave untouched' },
      {
        name: 'database', kind: 'folder',
        children: [
          { name: 'migrations', kind: 'folder',
            note: 'Run php artisan make:migration for each model',
            children: [
              { name: 'create_users_table.php',       kind: 'file', ext: 'php', tag: 'ref' },
              { name: 'create_employees_table.php',   kind: 'file', ext: 'php', tag: 'ref' },
              { name: 'create_attendance_table.php',  kind: 'file', ext: 'php', tag: 'ref' },
              { name: 'create_requests_table.php',    kind: 'file', ext: 'php', tag: 'ref' },
            ]
          },
        ]
      },
      { name: 'node_modules', kind: 'folder', note: 'Auto-generated — never edit', tag: 'skip' },
      { name: 'public',       kind: 'folder', note: 'Leave untouched' },
      {
        name: 'resources', kind: 'folder', open: true,
        note: '★ ALL FRONTEND FILES GO HERE',
        children: [
          {
            name: 'css', kind: 'folder', open: true,
            children: [
              {
                name: 'app.css', kind: 'file', ext: 'css', tag: 'edit',
                path: '← src/styles/theme.css',
                note: 'Paste full contents of theme.css here. This is your Tailwind + dark mode config.',
              },
            ]
          },
          {
            name: 'js', kind: 'folder', open: true,
            note: 'Main React + TypeScript source root',
            children: [
              {
                name: 'app.tsx', kind: 'file', ext: 'tsx', tag: 'edit',
                path: '← main entry point',
                note: 'Laravel Vite entry. Import App.tsx and mount React here:\nimport App from "./app/App";\nReactDOM.createRoot(document.getElementById("app")!).render(<App />);',
              },
              {
                name: 'bootstrap.ts', kind: 'file', ext: 'ts',
                note: 'Keep existing Laravel echo/axios bootstrap — add axios defaults if needed',
              },
              {
                name: 'app', kind: 'folder', open: true,
                note: '★ PASTE ALL REACT FILES INSIDE THIS FOLDER',
                children: [
                  {
                    name: 'App.tsx', kind: 'file', ext: 'tsx', tag: 'new',
                    path: '← src/app/App.tsx',
                    note: 'Root component. Wraps ThemeProvider, AuthProvider, RouterProvider.',
                  },
                  {
                    name: 'routes.tsx', kind: 'file', ext: 'tsx', tag: 'new',
                    path: '← src/app/routes.tsx',
                    note: 'All page routes with AuthGuard, LoginGuard, HomeRouter.',
                  },
                  {
                    name: 'context', kind: 'folder', open: true,
                    note: 'Global React Context providers',
                    children: [
                      { name: 'AuthContext.tsx',    kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/context/AuthContext.tsx',    note: 'User session, login/logout state' },
                      { name: 'RoleContext.tsx',    kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/context/RoleContext.tsx',    note: 'RBAC role type & setter'          },
                      { name: 'SidebarContext.tsx', kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/context/SidebarContext.tsx', note: 'Mobile sidebar open/close state'  },
                      { name: 'ThemeContext.tsx',   kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/context/ThemeContext.tsx',   note: 'Light / Dark / System theme'     },
                    ]
                  },
                  {
                    name: 'data', kind: 'folder', open: true,
                    note: 'Mock data — replace with Axios API calls later',
                    children: [
                      { name: 'juanData.ts',   kind: 'file', ext: 'ts', tag: 'new', path: '← src/app/data/juanData.ts',   note: 'Employee EMP-123 scoped demo data'      },
                      { name: 'mockData.ts',   kind: 'file', ext: 'ts', tag: 'new', path: '← src/app/data/mockData.ts',   note: '75 employees, attendance, requests'     },
                      { name: 'outletData.ts', kind: 'file', ext: 'ts', tag: 'new', path: '← src/app/data/outletData.ts', note: 'Per-outlet employees & chart datasets'  },
                    ]
                  },
                  {
                    name: 'components', kind: 'folder', open: true,
                    children: [
                      { name: 'Layout.tsx',      kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/Layout.tsx',      note: 'App shell: Sidebar + Header + <Outlet />' },
                      { name: 'Sidebar.tsx',     kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/Sidebar.tsx',     note: 'Role-aware left navigation panel'        },
                      { name: 'Header.tsx',      kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/Header.tsx',      note: 'Top bar: RBAC profile dropdown, bell, theme' },
                      { name: 'OutletLayout.tsx',kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/OutletLayout.tsx',note: 'Layout wrapper for outlet sub-pages'     },
                      { name: 'OutletNav.tsx',   kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/OutletNav.tsx',   note: 'Outlet tab navigation'                   },
                      {
                        name: 'pages', kind: 'folder', open: true,
                        note: 'Admin / HR / Manager dashboards',
                        children: [
                          { name: 'Login.tsx',         kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/pages/Login.tsx',         note: 'Auth page with carousel + demo accounts + register' },
                          { name: 'Dashboard.tsx',     kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/pages/Dashboard.tsx',     note: 'DSS analytics + KPI cards + EoM leaderboard'       },
                          { name: 'Employees.tsx',     kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/pages/Employees.tsx',     note: 'Centralized employee records table'                 },
                          { name: 'Attendance.tsx',    kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/pages/Attendance.tsx',    note: 'Biometric attendance grid & processing'             },
                          { name: 'Requests.tsx',      kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/pages/Requests.tsx',      note: 'Multi-level Leave / OT / UT approval flow'         },
                          { name: 'Performance.tsx',   kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/pages/Performance.tsx',   note: 'Scoring, radar charts, evaluation module'          },
                          { name: 'Payroll.tsx',       kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/pages/Payroll.tsx',       note: 'Payslip generation + biometric sync widget'        },
                          { name: 'HRDocuments.tsx',   kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/pages/HRDocuments.tsx',   note: 'Centralized records management table'              },
                          { name: 'SystemSettings.tsx',kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/pages/SystemSettings.tsx',note: 'DSS weight sliders, RBAC config, automation'       },
                        ]
                      },
                      {
                        name: 'employee', kind: 'folder', open: true,
                        note: 'Employee self-service portal — Employee role only',
                        children: [
                          { name: 'EmployeePortal.tsx',   kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/employee/EmployeePortal.tsx',   note: 'Personal dashboard: schedule, stats, payslip peek'     },
                          { name: 'DigitalRequests.tsx',  kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/employee/DigitalRequests.tsx',  note: 'Submit Leave / Overtime / Undertime requests'          },
                          { name: 'MyAttendance.tsx',     kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/employee/MyAttendance.tsx',     note: 'Personal DTR log with monthly summary'                 },
                          { name: 'MyRequests.tsx',       kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/employee/MyRequests.tsx',       note: 'Track submitted request history & approvals'           },
                          { name: 'PayslipHistory.tsx',   kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/employee/PayslipHistory.tsx',   note: 'Full payslip history with breakdown modal'             },
                          { name: 'ProfileSettings.tsx',  kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/employee/ProfileSettings.tsx',  note: '★ RBAC-isolated: Employee-only profile edit page'      },
                          { name: 'HRTools.tsx',          kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/employee/HRTools.tsx',          note: 'DTR Form, SALN wizard, Certificates gallery, PDS form' },
                        ]
                      },
                      {
                        name: 'ats', kind: 'folder', open: true,
                        note: 'Applicant Tracking System — HR Admin / GM only',
                        children: [
                          { name: 'HRPipeline.tsx',         kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/ats/HRPipeline.tsx',         note: '5-column Kanban board for recruitment'           },
                          { name: 'ManagerEvaluation.tsx',  kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/ats/ManagerEvaluation.tsx',  note: 'Interview scoring & hiring decision form'        },
                          { name: 'HiredEmployeeProfile.tsx',kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/ats/HiredEmployeeProfile.tsx',note: 'Auto-populated profile after hire conversion'   },
                          { name: 'RecruitmentForm.tsx',    kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/ats/RecruitmentForm.tsx',    note: 'Public job application form (no auth)'          },
                          { name: 'ApplicantPortal.tsx',    kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/ats/ApplicantPortal.tsx',    note: 'Public applicant status tracker (no auth)'     },
                          { name: 'StatusBadge.tsx',        kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/ats/StatusBadge.tsx',        note: 'Reusable ATS status chip component'             },
                        ]
                      },
                      {
                        name: 'outlets', kind: 'folder', open: true,
                        note: 'Individual outlet operation dashboards',
                        children: [
                          { name: 'MariaClara.tsx', kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/outlets/MariaClara.tsx', note: 'Maria Clara Restaurant & Resort ops dashboard' },
                          { name: 'Pool.tsx',       kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/outlets/Pool.tsx',       note: 'The Pool — aquatics & capacity charts'        },
                          { name: 'Payag.tsx',      kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/outlets/Payag.tsx',      note: 'Payag Grill — orders, events, stations'      },
                          { name: 'Cafe.tsx',       kind: 'file', ext: 'tsx', tag: 'new', path: '← src/app/components/outlets/Cafe.tsx',       note: 'Café Buenaventura — hourly orders & baristas' },
                        ]
                      },
                      {
                        name: 'ui', kind: 'folder',
                        note: 'ShadCN UI primitives — copy entire folder as-is',
                        children: [
                          { name: 'button.tsx',    kind: 'file', ext: 'tsx', tag: 'new' },
                          { name: 'input.tsx',     kind: 'file', ext: 'tsx', tag: 'new' },
                          { name: 'select.tsx',    kind: 'file', ext: 'tsx', tag: 'new' },
                          { name: 'dialog.tsx',    kind: 'file', ext: 'tsx', tag: 'new' },
                          { name: 'badge.tsx',     kind: 'file', ext: 'tsx', tag: 'new' },
                          { name: 'table.tsx',     kind: 'file', ext: 'tsx', tag: 'new' },
                          { name: 'tabs.tsx',      kind: 'file', ext: 'tsx', tag: 'new' },
                          { name: 'card.tsx',      kind: 'file', ext: 'tsx', tag: 'new' },
                          { name: 'slider.tsx',    kind: 'file', ext: 'tsx', tag: 'new' },
                          { name: '... +40 more',  kind: 'info' },
                        ]
                      },
                    ]
                  },
                ]
              },
            ]
          },
          {
            name: 'views', kind: 'folder',
            children: [
              {
                name: 'app.blade.php', kind: 'file', ext: 'blade', tag: 'edit',
                note: 'The HTML shell. Must have <div id="app"></div> and @vite([\'resources/css/app.css\', \'resources/js/app.tsx\'])',
              },
            ]
          },
        ]
      },
      {
        name: 'routes', kind: 'folder',
        children: [
          { name: 'api.php', kind: 'file', ext: 'php', tag: 'edit',
            note: 'Add Laravel Sanctum API routes:\nRoute::middleware("auth:sanctum")->group(fn() => [\n  apiResource("employees"), apiResource("requests"), ...\n]);'
          },
          { name: 'web.php', kind: 'file', ext: 'php', tag: 'edit',
            note: 'Add catch-all SPA route:\nRoute::get("/{any}", fn() => view("app"))->where("any", ".*");'
          },
        ]
      },
      { name: 'storage',  kind: 'folder', note: 'Leave untouched' },
      { name: 'tests',    kind: 'folder', note: 'Leave untouched' },
      { name: 'vendor',   kind: 'folder', note: 'Composer packages — never edit', tag: 'skip' },
      { name: '.env',            kind: 'file', ext: 'ts',  tag: 'edit', note: 'Add: APP_URL, DB_* credentials, SANCTUM settings' },
      { name: 'package.json',    kind: 'file', ext: 'json', tag: 'edit', note: 'Run: npm install react react-dom react-router recharts lucide-react' },
      { name: 'vite.config.js',  kind: 'file', ext: 'js',  tag: 'edit', note: 'Must include: laravel({ input: ["resources/css/app.css","resources/js/app.tsx"] }) + react()' },
      { name: 'tsconfig.json',   kind: 'file', ext: 'json', tag: 'new',  note: 'Create this file. Set: "jsx": "react-jsx", "moduleResolution": "bundler", "paths": {"@/*": ["./resources/js/*"]}' },
    ]
  }
];

// ─── Legend ───────────────────────────────────────────────────────────────────
const LEGEND = [
  { tag: 'new',  ...TAG_STYLE['new'],  desc: 'Create this file — paste code from the chat export' },
  { tag: 'edit', ...TAG_STYLE['edit'], desc: 'File already exists — paste/merge code into it'     },
  { tag: 'skip', ...TAG_STYLE['skip'], desc: 'Auto-generated — do not touch'                       },
  { tag: 'ref',  ...TAG_STYLE['ref'],  desc: 'Future Laravel PHP file — create after frontend done' },
];

// ─── Component ────────────────────────────────────────────────────────────────
export function FilePlacementGuide() {
  const [search, setSearch]       = useState('');
  const [copied, setCopied]       = useState('');
  const [expanded, setExpanded]   = useState<Set<string>>(new Set());
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const [filter, setFilter]       = useState<string | null>(null);

  // Build initial open paths from tree
  function collectOpen(nodes: TreeNode[], parentPath = ''): Set<string> {
    const set = new Set<string>();
    nodes.forEach(n => {
      const p = `${parentPath}/${n.name}`;
      if (n.open) set.add(p);
      if (n.children) collectOpen(n.children, p).forEach(v => set.add(v));
    });
    return set;
  }

  const [openPaths, setOpenPaths] = useState<Set<string>>(() => collectOpen(TREE));

  const togglePath = (path: string) => {
    setOpenPaths(prev => {
      const next = new Set(prev);
      next.has(path) ? next.delete(path) : next.add(path);
      return next;
    });
  };

  const copyPath = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(''), 1800);
  };

  function matchesSearch(node: TreeNode): boolean {
    if (!search && !filter) return true;
    const q = search.toLowerCase();
    const nameMatch  = node.name.toLowerCase().includes(q);
    const noteMatch  = node.note?.toLowerCase().includes(q) ?? false;
    const pathMatch  = node.path?.toLowerCase().includes(q) ?? false;
    const filterMatch = filter ? node.tag === filter : true;
    const textMatch  = !search || nameMatch || noteMatch || pathMatch;
    return textMatch && filterMatch;
  }

  function nodeHasMatch(node: TreeNode): boolean {
    if (matchesSearch(node)) return true;
    return node.children?.some(c => nodeHasMatch(c)) ?? false;
  }

  // Render
  function renderNode(node: TreeNode, parentPath: string, depth: number): React.ReactNode {
    if (node.kind === 'info') {
      return (
        <div key={`${parentPath}-info`} className="flex items-center gap-2 py-1"
             style={{ paddingLeft: `${depth * 16 + 8}px` }}>
          <span style={{ fontSize: '11px', color: '#5E6470', fontStyle: 'italic' }}>
            {node.name}
          </span>
        </div>
      );
    }

    if (!nodeHasMatch(node)) return null;

    const nodePath  = `${parentPath}/${node.name}`;
    const isOpen    = openPaths.has(nodePath);
    const isActive  = highlighted === nodePath;
    const isFolder  = node.kind === 'folder';
    const tagStyle  = node.tag ? TAG_STYLE[node.tag] : null;
    const extColor  = node.ext ? EXT_COLOR[node.ext] ?? '#9CDCFE' : '#9CDCFE';

    return (
      <div key={nodePath}>
        {/* Row */}
        <div
          className="group flex items-start gap-0 cursor-pointer select-none rounded transition-colors duration-100"
          style={{
            paddingLeft: `${depth * 16 + 4}px`,
            background: isActive ? 'rgba(53,154,111,0.12)' : undefined,
          }}
          onClick={() => {
            if (isFolder) togglePath(nodePath);
            setHighlighted(isActive ? null : nodePath);
          }}
        >
          {/* Chevron for folders */}
          <span className="w-4 h-5 flex items-center justify-center shrink-0 mt-0.5">
            {isFolder
              ? isOpen
                ? <ChevronDown  className="w-3 h-3" style={{ color: '#6B7280' }} />
                : <ChevronRight className="w-3 h-3" style={{ color: '#6B7280' }} />
              : <span className="w-3" />
            }
          </span>

          {/* Icon */}
          <span className="w-5 h-5 flex items-center justify-center shrink-0 mt-0.5 mr-1">
            {isFolder
              ? isOpen
                ? <FolderOpen className="w-4 h-4" style={{ color: '#E8C56A' }} />
                : <Folder     className="w-4 h-4" style={{ color: '#E8C56A' }} />
              : <FileCode    className="w-4 h-4" style={{ color: extColor  }} />
            }
          </span>

          {/* Name */}
          <div className="flex-1 min-w-0 py-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span style={{
                fontSize: '13px',
                color: isFolder ? '#CDD4DF' : extColor,
                fontWeight: isFolder ? 500 : 400,
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              }}>
                {node.name}
              </span>

              {/* Source path */}
              {node.path && (
                <span style={{ fontSize: '10px', color: '#5BB8A0', fontStyle: 'italic' }}>
                  {node.path}
                </span>
              )}

              {/* Tag badge */}
              {tagStyle && (
                <span
                  className="px-1.5 py-0.5 rounded"
                  style={{ fontSize: '9px', fontWeight: 700, background: tagStyle.bg, color: tagStyle.text, letterSpacing: '0.05em' }}
                >
                  {tagStyle.label}
                </span>
              )}

              {/* Folder note inline */}
              {isFolder && node.note && (
                <span style={{ fontSize: '10px', color: '#5E6470', fontStyle: 'italic' }}>
                  — {node.note}
                </span>
              )}
            </div>

            {/* File note expanded */}
            {!isFolder && node.note && isActive && (
              <div
                className="mt-1 mb-1 p-2 rounded"
                style={{ background: '#1E2A1A', border: '1px solid #2D3F2A', fontSize: '11px', color: '#9ABFA2', whiteSpace: 'pre-wrap', lineHeight: 1.6 }}
              >
                <div className="flex items-start gap-1.5">
                  <Info className="w-3 h-3 shrink-0 mt-0.5" style={{ color: '#5BB8A0' }} />
                  <span>{node.note}</span>
                </div>
                {node.path && (
                  <button
                    className="mt-1.5 flex items-center gap-1 px-2 py-1 rounded hover:opacity-80 transition-opacity"
                    style={{ background: '#1A3A22', fontSize: '10px', color: '#4ADE80' }}
                    onClick={e => { e.stopPropagation(); copyPath(node.path!.replace('← ', ''), nodePath); }}
                  >
                    {copied === nodePath
                      ? <><CheckCircle2 className="w-3 h-3" /> Copied!</>
                      : <><Copy className="w-3 h-3" /> Copy source path</>
                    }
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Children */}
        {isFolder && isOpen && node.children && (
          <div>
            {node.children.map(child => renderNode(child, nodePath, depth + 1))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: '#1E1E1E', fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Top Bar */}
      <div className="sticky top-0 z-20 border-b" style={{ background: '#252526', borderColor: '#3A3D40' }}>
        <div className="flex items-center gap-3 px-4 py-3">
          {/* VS Code traffic lights feel */}
          <div className="flex items-center gap-1.5 mr-2">
            <div className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#FEBC2E' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
          </div>

          <div className="flex items-center gap-2">
            <span style={{ fontSize: '11px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
              EXPLORER
            </span>
          </div>

          <div className="flex-1 mx-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: '#5E6470' }} />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search files..."
                className="w-full pl-8 pr-8 py-1.5 rounded"
                style={{
                  background: '#3C3C3C', border: '1px solid #555', color: '#CDD4DF',
                  fontSize: '12px', outline: 'none',
                }}
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2">
                  <X className="w-3.5 h-3.5" style={{ color: '#5E6470' }} />
                </button>
              )}
            </div>
          </div>

          <span style={{ fontSize: '10px', color: '#5E6470' }}>Click any file to see instructions</span>
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-2 px-4 pb-2.5 flex-wrap">
          <span style={{ fontSize: '10px', color: '#5E6470' }}>Filter:</span>
          {LEGEND.map(l => (
            <button
              key={l.tag}
              onClick={() => setFilter(filter === l.tag ? null : l.tag)}
              className="flex items-center gap-1.5 px-2 py-0.5 rounded transition-all"
              style={{
                fontSize: '10px', fontWeight: 600,
                background: filter === l.tag ? l.bg : 'rgba(255,255,255,0.05)',
                color: filter === l.tag ? l.text : '#6B7280',
                border: `1px solid ${filter === l.tag ? l.text + '40' : 'transparent'}`,
              }}
            >
              <span>{l.label}</span>
            </button>
          ))}
          {(search || filter) && (
            <button onClick={() => { setSearch(''); setFilter(null); }} style={{ fontSize: '10px', color: '#F87171' }}>
              × Clear
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex gap-0">
        {/* File Tree */}
        <div className="flex-1 overflow-x-auto py-2" style={{ minWidth: 0 }}>
          {TREE.map(n => renderNode(n, '', 0))}
        </div>

        {/* Right Legend Panel */}
        <div className="shrink-0 border-l py-4 px-4 space-y-5" style={{ width: '280px', borderColor: '#2D2F31', background: '#1A1B1D' }}>
          {/* Legend */}
          <div>
            <p style={{ fontSize: '9px', color: '#5E6470', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '10px' }}>
              FILE TAG LEGEND
            </p>
            <div className="space-y-2">
              {LEGEND.map(l => (
                <div key={l.tag} className="flex items-start gap-2">
                  <span className="px-1.5 py-0.5 rounded shrink-0" style={{ fontSize: '9px', fontWeight: 700, background: l.bg, color: l.text }}>
                    {l.label}
                  </span>
                  <span style={{ fontSize: '11px', color: '#9CA3AF', lineHeight: 1.4 }}>{l.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ borderTop: '1px solid #2D2F31', paddingTop: '16px' }}>
            <p style={{ fontSize: '9px', color: '#5E6470', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '10px' }}>
              QUICK SETUP STEPS
            </p>
            <div className="space-y-3">
              {[
                { step: '1', text: 'Install packages',         cmd: 'npm install react react-dom react-router recharts lucide-react tailwindcss @vitejs/plugin-react' },
                { step: '2', text: 'Create tsconfig.json',     cmd: 'See file note → click tsconfig.json in tree' },
                { step: '3', text: 'Edit vite.config.js',      cmd: 'laravel({ input: [...tsx] }) + react()' },
                { step: '4', text: 'Paste CSS into app.css',   cmd: 'resources/css/app.css ← theme.css' },
                { step: '5', text: 'Create resources/js/app/', cmd: 'Paste all .tsx and .ts files' },
                { step: '6', text: 'Edit app.blade.php',       cmd: '<div id="app"></div> + @vite(...)' },
                { step: '7', text: 'Edit routes/web.php',      cmd: 'Catch-all SPA route' },
                { step: '8', text: 'Run dev server',           cmd: 'php artisan serve & npm run dev' },
              ].map(s => (
                <div key={s.step} className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-white" style={{ background: '#359A6F', fontSize: '9px', fontWeight: 700, marginTop: '1px' }}>
                    {s.step}
                  </span>
                  <div>
                    <p style={{ fontSize: '11px', color: '#D1D5DB', fontWeight: 500 }}>{s.text}</p>
                    <p style={{ fontSize: '10px', color: '#5E6470', fontFamily: 'monospace', lineHeight: 1.5 }}>{s.cmd}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Critical Files */}
          <div style={{ borderTop: '1px solid #2D2F31', paddingTop: '16px' }}>
            <p style={{ fontSize: '9px', color: '#5E6470', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '10px' }}>
              CRITICAL FILES
            </p>
            <div className="space-y-1.5">
              {[
                { name: 'app.blade.php',       color: '#C586C0' },
                { name: 'resources/js/app.tsx',color: '#61AFEF' },
                { name: 'vite.config.js',       color: '#D7BA7D' },
                { name: 'tsconfig.json',        color: '#4EC9B0' },
                { name: 'routes/web.php',       color: '#C586C0' },
                { name: 'resources/css/app.css',color: '#CE9178' },
              ].map(f => (
                <div key={f.name} className="flex items-center gap-2">
                  <AlertCircle className="w-3 h-3 shrink-0" style={{ color: '#F59E0B' }} />
                  <span style={{ fontSize: '11px', color: f.color, fontFamily: 'monospace' }}>{f.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Total count */}
          <div style={{ borderTop: '1px solid #2D2F31', paddingTop: '14px' }}>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'New Files',  value: '45+', color: '#4ADE80' },
                { label: 'Edit Files', value: '6',   color: '#60A5FA' },
                { label: 'Contexts',   value: '4',   color: '#C084FC' },
                { label: 'Pages',      value: '22',  color: '#34D399' },
              ].map(s => (
                <div key={s.label} className="rounded p-2 text-center" style={{ background: '#242526' }}>
                  <p style={{ fontSize: '16px', fontWeight: 700, color: s.color }}>{s.value}</p>
                  <p style={{ fontSize: '9px', color: '#5E6470' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
