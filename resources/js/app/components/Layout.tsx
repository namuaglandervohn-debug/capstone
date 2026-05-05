import { Outlet } from 'react-router';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { RoleProvider } from '../context/RoleContext';
import { SidebarProvider, useSidebar } from '../context/SidebarContext';
import { useAuth } from '../context/AuthContext';

function LayoutInner() {
  const { user } = useAuth();
  const { isOpen, close } = useSidebar();

  return (
    <RoleProvider initialRole={user?.role}>
      <div className="flex h-screen bg-white overflow-hidden relative">
        {/* Mobile backdrop */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={close}
          />
        )}

        {/* Sidebar — drawer on mobile, static on desktop */}
        <div
          className={`
            fixed top-0 left-0 bottom-0 z-50 shrink-0
            lg:relative lg:z-auto lg:translate-x-0
            transition-transform duration-300 ease-in-out
            ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}
        >
          <Sidebar />
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          <Header />
          <main
            className="flex-1 overflow-y-auto px-3 py-3 sm:px-4 sm:py-4 md:p-6"
            style={{ background: '#F8FAFB' }}
          >
            <Outlet />
          </main>
        </div>
      </div>
    </RoleProvider>
  );
}

export function Layout() {
  return (
    <SidebarProvider>
      <LayoutInner />
    </SidebarProvider>
  );
}
