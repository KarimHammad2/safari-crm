"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  completeVendorPaymentsAndPostLedgers,
  findTransfer,
  formatCurrency,
  updateTransferStatus,
} from "@/lib/mockData";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";

export default function TransferDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [transfer, setTransfer] = useState(() => findTransfer(id));

  if (!transfer) {
    return (
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Transfer not found</h1>
        <p className="text-muted-foreground">We could not locate transfer {id}.</p>
      </div>
    );
  }

  const markTransferCompleted = () => {
    const updated = updateTransferStatus(id, "Transfer Completed");
    if (updated) setTransfer({ ...updated });
  };

  const markVendorPaymentsCompleted = () => {
    const updated = completeVendorPaymentsAndPostLedgers(id);
    if (updated) setTransfer({ ...updated });
  };

  const allowTransferComplete = transfer.status === "Sent";
  const allowVendorComplete = transfer.status === "Transfer Completed";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Transfer Request</p>
          <h1 className="text-3xl font-semibold tracking-tight">{transfer.id}</h1>
          <div className="mt-2 flex items-center gap-2">
            <StatusBadge status={transfer.status} />
            <Badge variant="outline">Request Date: {transfer.requestDate}</Badge>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Total Amount</p>
          <p className="text-3xl font-semibold">{formatCurrency(transfer.totalAmount)}</p>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>Expense Lines</CardTitle>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={!allowTransferComplete}
              onClick={markTransferCompleted}
            >
              Mark Transfer Completed
            </Button>
            <Button
              size="sm"
              disabled={!allowVendorComplete}
              onClick={markVendorPaymentsCompleted}
            >
              Mark Vendor Payments Completed & Post Ledgers
            </Button>
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking</TableHead>
                <TableHead>Lead Traveler</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Lodge / Camp</TableHead>
                <TableHead>Payment Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Notes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transfer.expenses.map((line) => (
                <TableRow key={line.id}>
                  <TableCell>{line.bookingId}</TableCell>
                  <TableCell>{line.leadTravelerLastName}</TableCell>
                  <TableCell>{line.category}</TableCell>
                  <TableCell>{line.lodgeCampName ?? "—"}</TableCell>
                  <TableCell>{line.paymentType}</TableCell>
                  <TableCell>{formatCurrency(line.amount)}</TableCell>
                  <TableCell>{line.notes ?? "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}


