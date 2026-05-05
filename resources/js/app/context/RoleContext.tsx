import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'HR Admin' | 'General Manager' | 'Supervisor' | 'Employee';

interface RoleCtx {
  role: UserRole;
  setRole: (r: UserRole) => void;
}

const RoleContext = createContext<RoleCtx>({ role: 'HR Admin', setRole: () => {} });

export const useRole = () => useContext(RoleContext);

export function RoleProvider({
  children,
  initialRole,
}: {
  children: ReactNode;
  initialRole?: UserRole;
}) {
  const [role, setRole] = useState<UserRole>(initialRole ?? 'HR Admin');
  return <RoleContext.Provider value={{ role, setRole }}>{children}</RoleContext.Provider>;
}
