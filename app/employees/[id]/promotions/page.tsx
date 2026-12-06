import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

/**
 * /employees/[id]/promotions – manage title upgrades, compensation changes, and download
 * official promotion letters. Consolidates promotion management into a single page.
 */
export default async function PromotionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // Placeholder: fetch promotion data for employee `id` here.
  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 p-4 md:p-8">
      {/* Header */}
      <Card>
        <CardHeader className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold">Manage Promotions</CardTitle>
          <Link href={`/employees/${id}`}>
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
        </CardHeader>
      </Card>

      {/* Title Upgrade */}
      <Card className="space-y-4">
        <CardHeader className="p-4">
          <CardTitle className="text-xl font-bold">Title Upgrade</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="new-title">New Title</Label>
            <Input id="new-title" placeholder="e.g. Senior Engineer" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="effective-date">Effective Date</Label>
            <Input id="effective-date" type="date" />
          </div>
        </CardContent>
      </Card>

      {/* Compensation Advancement */}
      <Card>
        <CardHeader className="p-4">
          <CardTitle>Compensation Advancement</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="new-salary">New Salary</Label>
            <Input id="new-salary" type="number" placeholder="USD per annum" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bonus">Bonus (optional)</Label>
            <Input id="bonus" type="number" placeholder="One‑time bonus" />
          </div>
        </CardContent>
      </Card>

      {/* Promotion Letter */}
      <Card>
        <CardHeader className="p-4">
          <CardTitle>Promotion Letter</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <Badge variant="secondary">Draft ready</Badge>
          <Button variant="outline">Download PDF</Button>
          <Button>Send to Employee</Button>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end gap-4 pt-4">
        <Button variant="outline">Cancel</Button>
        <Button>Save Promotion</Button>
      </div>
    </div>
  );
}
