import { Outlet } from 'react-router';
import { OutletNav } from './OutletNav';

export function OutletLayout() {
  return (
    <div className="flex flex-col h-full -m-3 sm:-m-4 md:-m-6">
      {/* Persistent outlet tab nav */}
      <OutletNav />

      {/* Outlet-specific dashboard content */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6" style={{ background: '#F8FAFB' }}>
        <Outlet />
      </div>
    </div>
  );
}
