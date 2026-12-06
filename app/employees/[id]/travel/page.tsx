"use client";

import Link from "next/link";
import { ArrowLeft, Plane, Calendar, CreditCard, CheckCircle, XCircle, Upload, FileText } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

/**
 * /employees/[id]/travel – business‑travel & air‑ticket management.
 * Includes:
 *   • New travel request form
 *   • List of existing requests
 *   • Approval section (when a pending request is selected) with file uploads for
 *     boarding‑pass and travel‑details documents.
 */
export default async function TravelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // -----------------------------------------------------------------
  // Mock data – replace with real fetches from /api/travel-requests.
  // -----------------------------------------------------------------
  const mockRequests = [
    {
      id: "T001",
      employeeId: id,
      purpose: "Conference in Berlin",
      destination: "Berlin, DE",
      departureDate: "2025-03-10",
      returnDate: "2025-03-15",
      airline: "Lufthansa",
      flightNumber: "LH1234",
      ticketCost: 850,
      status: "PENDING",
    },
    {
      id: "T002",
      employeeId: id,
      purpose: "Client meeting NYC",
      destination: "New York, US",
      departureDate: "2025-02-01",
      returnDate: "2025-02-03",
      airline: "Delta",
      flightNumber: "DL5678",
      ticketCost: 620,
      status: "APPROVED",
    },
  ];

  const [selected, setSelected] = useState(mockRequests[0]); // pick first for demo
  const [boardingPass, setBoardingPass] = useState<File | null>(null);
  const [travelDoc, setTravelDoc] = useState<File | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const handleApprove = async () => {
    if (!boardingPass || !travelDoc) {
      alert("Please upload both boarding pass and travel document before approving.");
      return;
    }
    setActionLoading(true);
    // In a real app you would send a multipart/form‑data request containing the files
    // and update the request status to APPROVED.
    console.log("Approving", selected.id, boardingPass, travelDoc);
    // simulate delay
    await new Promise((r) => setTimeout(r, 800));
    setActionLoading(false);
    alert("Travel request approved!");
  };

  const handleReject = async () => {
    setActionLoading(true);
    // send status change to REJECTED – no files needed
    await new Promise((r) => setTimeout(r, 500));
    setActionLoading(false);
    alert("Travel request rejected.");
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 p-4 md:p-8">
      {/* Header */}
      <Card>
        <CardHeader className="flex items-center justify-between p-4">
          <CardTitle className="text-2xl font-bold">Business Travel & Air Tickets</CardTitle>
          <Link href={`/employees/${id}`}>
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
        </CardHeader>
      </Card>

      {/* New Travel Request Form */}
      <Card>
        <CardHeader className="p-4">
          <CardTitle className="flex items-center gap-2">
            <Plane className="h-5 w-5" aria-hidden="true" /> New Travel Request
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 p-4">
          {/* Simplified form – replace with actual submit logic */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              alert("Submit travel request – not wired in this scaffold.");
            }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <div className="space-y-2">
              <Label htmlFor="purpose">Purpose</Label>
              <Input id="purpose" name="purpose" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="destinationCountry">Destination Country *</Label>
              <Input id="destinationCountry" name="destinationCountry" placeholder="e.g. Qatar" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="destinationCity">Destination City</Label>
              <Input id="destinationCity" name="destinationCity" placeholder="e.g. Doha" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="departureDate">Departure</Label>
              <Input id="departureDate" name="departureDate" type="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="returnDate">Return</Label>
              <Input id="returnDate" name="returnDate" type="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="airline">Airline</Label>
              <Input id="airline" name="airline" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="flightNumber">Flight #</Label>
              <Input id="flightNumber" name="flightNumber" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="ticketCost">Ticket Cost (USD)</Label>
              <Input id="ticketCost" name="ticketCost" type="number" step="0.01" />
            </div>
            <Button type="submit" className="sm:col-span-2 w-full">
              Submit Request
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Pending request details & approval */}
      {selected && selected.status === "PENDING" && (
        <>
          <Card>
            <CardHeader className="p-4">
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" aria-hidden="true" /> Approve Request {selected.id}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Purpose</Label>
                  <p>{selected.purpose}</p>
                </div>
                <div className="space-y-2">
                  <Label>Destination</Label>
                  <p>{selected.destination}</p>
                </div>
                <div className="space-y-2">
                  <Label>Departure</Label>
                  <p>{selected.departureDate}</p>
                </div>
                <div className="space-y-2">
                  <Label>Return</Label>
                  <p>{selected.returnDate}</p>
                </div>
                <div className="space-y-2">
                  <Label>Airline / Flight</Label>
                  <p>{selected.airline} / {selected.flightNumber}</p>
                </div>
                <div className="space-y-2">
                  <Label>Ticket Cost</Label>
                  <p>${selected.ticketCost}</p>
                </div>
              </div>

              {/* File uploads */}
              <div className="grid gap-4 sm:grid-cols-2 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="boardingPass">Boarding Pass (PDF)</Label>
                  <Input
                    id="boardingPass"
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => setBoardingPass(e.target.files?.[0] ?? null)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="travelDoc">Travel Details Document (PDF)</Label>
                  <Input
                    id="travelDoc"
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => setTravelDoc(e.target.files?.[0] ?? null)}
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-4">
                <Button
                  variant="outline"
                  onClick={handleReject}
                  disabled={actionLoading}
                  className="flex items-center"
                >
                  <XCircle className="h-4 w-4 mr-2" /> Reject
                </Button>
                <Button
                  onClick={handleApprove}
                  disabled={actionLoading}
                  className="flex items-center"
                >
                  <CheckCircle className="h-4 w-4 mr-2" /> Approve
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Travel History Table */}
      <Card>
        <CardHeader className="p-4">
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" aria-hidden="true" /> Travel History
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 overflow-x-auto">
          {mockRequests.length === 0 ? (
            <p className="text-sm text-muted-foreground">No travel records.</p>
          ) : (
            <table className="min-w-full table-auto border-collapse">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>
                  <th className="p-2 text-left">ID</th>
                  <th className="p-2 text-left">Purpose</th>
                  <th className="p-2 text-left">Destination</th>
                  <th className="p-2 text-left">Departure</th>
                  <th className="p-2 text-left">Return</th>
                  <th className="p-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockRequests.map((t) => (
                  <tr key={t.id} className="border-b dark:border-slate-700">
                    <td className="p-2 font-medium">{t.id}</td>
                    <td className="p-2">{t.purpose}</td>
                    <td className="p-2">{t.destination}</td>
                    <td className="p-2">{t.departureDate}</td>
                    <td className="p-2">{t.returnDate}</td>
                    <td className="p-2">
                      <Badge variant={t.status === "APPROVED" ? "default" : t.status === "REJECTED" ? "destructive" : "secondary"}>
                        {t.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
