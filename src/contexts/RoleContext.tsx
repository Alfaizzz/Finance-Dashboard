// src/contexts/RoleContext.tsx
import { createContext, useContext, useState, type ReactNode } from 'react';

type Role = 'admin' | 'viewer';

interface RoleContextType {
  role: Role;
  setRole: (role: Role) => void;
  isAdmin: boolean;
  isViewer: boolean;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<Role>('admin'); // default can be 'viewer' too

  const isAdmin = role === 'admin';
  const isViewer = role === 'viewer';

  return (
    <RoleContext.Provider value={{ role, setRole, isAdmin, isViewer }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) throw new Error('useRole must be used within RoleProvider');
  return context;
};