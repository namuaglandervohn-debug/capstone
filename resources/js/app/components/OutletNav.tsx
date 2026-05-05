import { NavLink, useMatch } from 'react-router';
import { Utensils, Waves, Flame, Coffee } from 'lucide-react';

export const OUTLET_TABS = [
  {
    key:   'maria-clara',
    path:  '/outlets/maria-clara',
    label: 'Maria Clara Restaurant',
    short: 'Restaurant',
    icon:  Utensils,
    color: '#359A6F',
    bg:    '#EBF5F0',
    count: 18,
  },
  {
    key:   'pool',
    path:  '/outlets/pool',
    label: 'The Pool',
    short: 'Pool',
    icon:  Waves,
    color: '#3B82F6',
    bg:    '#EFF6FF',
    count: 14,
  },
  {
    key:   'payag',
    path:  '/outlets/payag',
    label: 'Payag Grill',
    short: 'Payag',
    icon:  Flame,
    color: '#F97316',
    bg:    '#FFF7ED',
    count: 17,
  },
  {
    key:   'cafe',
    path:  '/outlets/cafe',
    label: 'Café Buenaventura',
    short: 'Café',
    icon:  Coffee,
    color: '#D97706',
    bg:    '#FFFBEB',
    count: 15,
  },
] as const;

export function OutletNav() {
  return (
    <div className="bg-white border-b border-gray-100 px-3 sm:px-6 shrink-0">
      <div className="flex items-center gap-0 overflow-x-auto scrollbar-none">
        {OUTLET_TABS.map(tab => {
          return (
            <OutletTab key={tab.key} tab={tab} />
          );
        })}
      </div>
    </div>
  );
}

function OutletTab({ tab }: { tab: typeof OUTLET_TABS[number] }) {
  const match = useMatch(tab.path);
  const isActive = !!match;

  return (
    <NavLink
      to={tab.path}
      className={`
        flex items-center gap-2 px-4 py-3.5 shrink-0 border-b-2 transition-all duration-150
        ${isActive
          ? 'border-b-[#359A6F]'
          : 'border-b-transparent hover:border-b-gray-200'
        }
      `}
    >
      {/* Icon bubble */}
      <div
        className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${isActive ? 'opacity-100' : 'opacity-60'}`}
        style={{ background: isActive ? tab.bg : '#F3F4F6' }}
      >
        <tab.icon
          className="w-3 h-3"
          style={{ color: isActive ? tab.color : '#9CA3AF' }}
        />
      </div>

      {/* Label */}
      <span
        className="whitespace-nowrap transition-colors"
        style={{
          fontSize: '13px',
          fontWeight: isActive ? 600 : 400,
          color: isActive ? '#111827' : '#6B7280',
        }}
      >
        <span className="hidden sm:inline">{tab.label}</span>
        <span className="sm:hidden">{tab.short}</span>
      </span>

      {/* Staff count badge */}
      <span
        className={`hidden md:inline-flex items-center px-1.5 py-0.5 rounded-full transition-colors`}
        style={{
          fontSize: '10px',
          fontWeight: 500,
          background: isActive ? tab.bg : '#F3F4F6',
          color: isActive ? tab.color : '#9CA3AF',
        }}
      >
        {tab.count}
      </span>

      {/* Active dot indicator */}
      {isActive && (
        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: tab.color }} />
      )}
    </NavLink>
  );
}
