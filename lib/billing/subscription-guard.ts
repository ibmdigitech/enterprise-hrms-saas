import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";

/**
 * Checks whether a given HRMS module/service is enabled for a tenant
 * based on their active subscription and company module overrides.
 * SUPER_ADMIN always has access.
 */
export async function isModuleEnabledForTenant(
  tenantId: string | null,
  moduleKey: string,
  userRole?: string | null
): Promise<boolean> {
  if (userRole === "SUPER_ADMIN") return true;
  if (!tenantId) return false;

  const tenantSub = await prisma.tenantSubscription.findUnique({
    where: { tenantId },
    include: { plan: true },
  });

  if (tenantSub && !["ACTIVE", "TRIALING"].includes(tenantSub.status)) {
    return false;
  }

  // Check tenant/company-level module override
  const companyModule = await prisma.companyModule.findFirst({
    where: {
      tenantId,
      module: { key: moduleKey },
    },
    select: { status: true },
  });

  if (companyModule) {
    return companyModule.status === "ACTIVE";
  }

  // Fallback: check plan features JSON if configured
  const features = tenantSub?.plan?.features as Record<string, unknown> | null | undefined;
  if (features && moduleKey in features) {
    return Boolean(features[moduleKey]);
  }

  return true;
}

/**
 * Server-component guard for subscription-gated service pages.
 * Redirects to /dashboard/admin/subscription?locked=<moduleKey> if disabled.
 */
export async function requireSubscriptionModule(moduleKey: string): Promise<void> {
  const session = await auth();
  if (!session?.user?.email) redirect("/login");

  const dbUser = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: {
      role: true,
      employee: { select: { tenantId: true } },
      memberships: { where: { status: "ACTIVE" }, select: { tenantId: true }, take: 1 },
    },
  });

  if (!dbUser) redirect("/login");
  if (dbUser.role === "SUPER_ADMIN") return;

  const tenantId = dbUser.employee?.tenantId || dbUser.memberships?.[0]?.tenantId || null;
  const enabled = await isModuleEnabledForTenant(tenantId, moduleKey, dbUser.role);

  if (!enabled) {
    redirect(`/dashboard/admin/subscription?locked=${encodeURIComponent(moduleKey)}`);
  }
}
