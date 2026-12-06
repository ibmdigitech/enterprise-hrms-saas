import Link from "next/link";
import { ArrowLeft, CheckCircle, XCircle, Calendar, CreditCard, User } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

/**
 * /loans – monitor and manage employee loan applications.
 * This page includes sections for:
 *   • Pending loan applications list
 *   • Selected loan details
 *   • Approval / rejection actions
 *   • Repayment schedule overview
 *   • Footer actions
 * UI follows the same design system as other pages.
 */
export default async function LoansPage() {
  // Placeholder data – replace with real API calls.
  const pendingLoans = [
    { id: "L001", employee: "Alice Smith", amount: 5000, requestedAt: "2024-12-01" },
    { id: "L002", employee: "Bob Johnson", amount: 3000, requestedAt: "2024-12-05" },
  ];

  const selectedLoan = pendingLoans[0] || null; // For demo, pick first.

  const repaymentSchedule = selectedLoan
    ? [
        { installment: 1, due: "2025-01-01", amount: 500 },
        { installment: 2, due: "2025-02-01", amount: 500 },
        { installment: 3, due: "2025-03-01", amount: 500 },
        { installment: 4, due: "2025-04-01", amount: 500 },
        { installment: 5, due: "2025-05-01", amount: 500 },
        { installment: 6, due: "2025-06-01", amount: 500 },
      ]
    : [];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 p-4 md:p-8">
      {/* Page Header */}
      <Card>
        <CardHeader className="flex items-center justify-between p-4">
          <CardTitle className="text-2xl font-bold">Loan Management</CardTitle>
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
        </CardHeader>
      </Card>

      {/* Pending Applications */}
      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-xl font-semibold">Pending Applications</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Loan ID</TableHead>
                <TableHead>Employee</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Requested</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingLoans.map((loan) => (
                <TableRow key={loan.id}>
                  <TableCell>{loan.id}</TableCell>
                  <TableCell>{loan.employee}</TableCell>
                  <TableCell>${loan.amount.toLocaleString()}</TableCell>
                  <TableCell>{loan.requestedAt}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">Pending</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {selectedLoan && (
        <>
          {/* Loan Details */}
          <Card>
            <CardHeader className="p-4">
              <CardTitle className="text-xl font-semibold">Loan Details – {selectedLoan.id}</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 p-4 sm:grid-cols-2">
              <div>
                <strong>Employee:</strong> {selectedLoan.employee}
              </div>
              <div>
                <strong>Amount:</strong> ${selectedLoan.amount.toLocaleString()}
              </div>
              <div>
                <strong>Requested At:</strong> {selectedLoan.requestedAt}
              </div>
              <div>
                <strong>Type:</strong> Personal Loan
              </div>
            </CardContent>
          </Card>

          {/* Approval Actions */}
          <Card>
            <CardHeader className="p-4">
              <CardTitle className="text-xl font-semibold">Actions</CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex gap-4">
              <Button variant="outline" className="flex items-center">
                <CheckCircle className="h-4 w-4 mr-2" /> Approve
              </Button>
              <Button variant="destructive" className="flex items-center">
                <XCircle className="h-4 w-4 mr-2" /> Reject
              </Button>
            </CardContent>
          </Card>

          {/* Repayment Schedule */}
          <Card>
            <CardHeader className="p-4">
              <CardTitle className="text-xl font-semibold">Repayment Schedule</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>#</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {repaymentSchedule.map((inst) => (
                    <TableRow key={inst.installment}>
                      <TableCell>{inst.installment}</TableCell>
                      <TableCell>{inst.due}</TableCell>
                      <TableCell>${inst.amount}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">Pending</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
