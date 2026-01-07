"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/status-badge";
import { formatCurrency, transferRequests, TransferStatus } from "@/lib/mockData";

const statusOptions: Array<TransferStatus | "all"> = [
  "all",
  "Draft",
  "Sent",
  "Transfer Completed",
  "Vendor Payments Completed",
];

export default function TransfersPage() {
  const [status, setStatus] = useState<TransferStatus | "all">("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const filtered = useMemo(() => {
    return transferRequests.filter((tr) => {
      if (status !== "all" && tr.status !== status) return false;
      const requestDate = new Date(tr.requestDate);
      if (startDate && requestDate < new Date(startDate)) return false;
      if (endDate && requestDate > new Date(endDate)) return false;
      return true;
    });
  }, [status, startDate, endDate]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">Transfers & vendor requests</p>
          <h1 className="text-2xl font-semibold tracking-tight">Transfers</h1>
        </div>
        <Button asChild>
          <Link href="/transfers/new">Create Transfer Request</Link>
        </Button>
      </div>

      <Card>
        <CardHeader className="space-y-4">
          <CardTitle>Filters</CardTitle>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1">
              <p className="text-sm text-muted-foreground">Status</p>
              <Select value={status} onValueChange={(value) => setStatus(value as TransferStatus | "all")}>
                <SelectTrigger className="w-[220px]">
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm text-muted-foreground">Start date</p>
              <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm text-muted-foreground">End date</p>
              <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transfer ID</TableHead>
                <TableHead>Request Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((tr) => (
                <TableRow key={tr.id}>
                  <TableCell>{tr.id}</TableCell>
                  <TableCell>{tr.requestDate}</TableCell>
                  <TableCell>
                    <StatusBadge status={tr.status} />
                  </TableCell>
                  <TableCell>{formatCurrency(tr.totalAmount)}</TableCell>
                  <TableCell>{tr.createdBy}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="secondary" size="sm" asChild>
                      <Link href={`/transfers/${tr.id}`}>Open</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}


