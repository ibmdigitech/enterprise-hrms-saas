"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/layout/SidebarOptimized";
import { AppHeader } from "@/components/layout/AppHeader";

interface AppShellProps {
  children: React.ReactNode;
  isLoggedIn: boolean;
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    role?: string | null;
    tenantId?: string | null;
    tenantSlug?: string | null;
  };
  currentTenantName?: string | null;
  tenants?: Array<{ id: string; name: string; slug: string; role: string }>;
}

export function AppShell({
  children,
  isLoggedIn,
  user,
  currentTenantName,
  tenants,
}: AppShellProps) {
  const pathname = usePathname();
  const isSuperAdminPortal = pathname.startsWith("/super-admin");
  const isLoginPage = pathname.startsWith("/login");

  if (isSuperAdminPortal || isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {isLoggedIn && <Sidebar user={user} currentTenantName={currentTenantName} />}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {isLoggedIn && (
          <AppHeader
            user={user}
            currentTenantName={currentTenantName}
            tenants={tenants}
          />
        )}
        <main className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
