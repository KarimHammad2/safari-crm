"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { bookings, summarizeBookingStatuses } from "@/lib/mockData";

export default function ReportsPage() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [appliedRange, setAppliedRange] = useState<{ start?: string; end?: string }>({});

  const filtered = useMemo(() => {
    return bookings.filter((booking) => {
      const start = appliedRange.start ? new Date(appliedRange.start) : null;
      const end = appliedRange.end ? new Date(appliedRange.end) : null;
      const bookingStart = new Date(booking.startDate);
      if (start && bookingStart < start) return false;
      if (end && bookingStart > end) return false;
      return true;
    });
  }, [appliedRange]);

  const statusCounts = summarizeBookingStatuses(filtered);
  const ledgerEntries = filtered.flatMap((b) => b.ledger);
  const totalReceived = ledgerEntries.filter((entry) => entry.amount > 0).reduce((sum, entry) => sum + entry.amount, 0);
  const totalPaid = ledgerEntries.filter((entry) => entry.amount < 0).reduce((sum, entry) => sum + entry.amount, 0);
  const profit = totalReceived + totalPaid;
  const travelerCount = filtered.reduce((sum, booking) => sum + booking.groups.reduce((g, group) => g + group.travelers.length, 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">High level rollups</p>
          <h1 className="text-2xl font-semibold tracking-tight">Reports</h1>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Date Range</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <p className="text-sm text-muted-foreground">Start date</p>
            <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-sm text-muted-foreground">End date</p>
            <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>
          <Button
            className="sm:self-start"
            onClick={() => setAppliedRange({ start: startDate || undefined, end: endDate || undefined })}
          >
            Apply Filter
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <ReportCard title="Upcoming Bookings" value={statusCounts.upcoming} />
        <ReportCard title="Running Bookings" value={statusCounts.running} />
        <ReportCard title="Past Bookings" value={statusCounts.past} />
        <ReportCard title="Payments Received" value={`$${totalReceived.toLocaleString()}`} />
        <ReportCard title="Vendor Payments" value={`$${Math.abs(totalPaid).toLocaleString()}`} />
        <ReportCard title="Profit (bookings)" value={`$${profit.toLocaleString()}`} />
        <ReportCard title="Travelers in period" value={travelerCount} />
      </div>
    </div>
  );
}

function ReportCard({ title, value }: { title: string; value: number | string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-semibold">{value}</div>
      </CardContent>
    </Card>
  );
}


