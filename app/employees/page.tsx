import prisma from "@/lib/prisma";
import EmployeeList from "./employee-list";
import { requirePagePermission } from "@/lib/auth/page-guard";
import { PERMISSIONS } from "@/lib/auth/permissions";
import { auth } from "@/auth";

export default async function EmployeesPage() {
    // The employee master record is HR/ADMIN data. This page previously checked
    // only that a session existed, so any authenticated STAFF account could read
    // the full employee directory — including government IDs, bank details and
    // salary components. Requires an explicit capability now.
    await requirePagePermission(PERMISSIONS.EMPLOYEES_VIEW);

    const session = await auth();
    const dbUser = session?.user?.email
        ? await prisma.user.findUnique({
              where: { email: session.user.email },
              select: {
                  role: true,
                  employee: { select: { tenantId: true } },
                  memberships: { where: { status: "ACTIVE" }, select: { tenantId: true }, take: 1 },
              },
          })
        : null;

    const tenantId = dbUser?.employee?.tenantId || dbUser?.memberships?.[0]?.tenantId || null;
    const isSuperAdmin = dbUser?.role === "SUPER_ADMIN";
    const tenantFilter = !isSuperAdmin && tenantId ? { tenantId } : {};

    const employees = await prisma.employee.findMany({
        where: tenantFilter,
        orderBy: { firstName: 'asc' }
    });

    // Fetch managers (anyone in HR or Admin role, or just all employees for selection)
    const managers = await prisma.employee.findMany({
        where: tenantFilter,
        orderBy: { firstName: 'asc' },
        select: {
            id: true,
            firstName: true,
            lastName: true
        }
    });

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <EmployeeList
                initialEmployees={JSON.parse(JSON.stringify(employees))}
                managers={JSON.parse(JSON.stringify(managers))}
            />
        </div>
    );
}
