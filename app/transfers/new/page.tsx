"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/status-badge";
import {
  addTransferRequest,
  bookings,
  CURRENT_USER,
  formatCurrency,
  TransferExpenseLine,
  TransferStatus,
} from "@/lib/mockData";

type EditableLine = TransferExpenseLine & { tempId: string };

export default function NewTransferPage() {
  const router = useRouter();
  const [status, setStatus] = useState<TransferStatus>("Draft");
  const [requestDate, setRequestDate] = useState(new Date().toISOString().split("T")[0]);
  const [expenses, setExpenses] = useState<EditableLine[]>([
    createEmptyLine("line-1"),
  ]);

  const totalAmount = useMemo(
    () => expenses.reduce((sum, line) => sum + (Number(line.amount) || 0), 0),
    [expenses],
  );

  const locked = status === "Sent";

  const updateLine = (id: string, changes: Partial<EditableLine>) => {
    setExpenses((prev) =>
      prev.map((line) => (line.tempId === id ? { ...line, ...changes } : line)),
    );
  };

  const addLine = () => {
    setExpenses((prev) => [...prev, createEmptyLine(`line-${prev.length + 1}`)]);
  };

  const removeLine = (id: string) => {
    setExpenses((prev) => prev.filter((line) => line.tempId !== id));
  };

  const sendTransfer = () => {
    const validExpenses = expenses
      .filter((line) => line.bookingId && Number(line.amount) > 0)
      .map<TransferExpenseLine>(({ tempId, ...rest }) => rest);
    if (!validExpenses.length) return;
    const created = addTransferRequest({
      requestDate,
      expenses: validExpenses,
      createdBy: CURRENT_USER,
    });
    setStatus("Sent");
    router.push(`/transfers/${created.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Transfer Request</p>
          <h1 className="text-3xl font-semibold tracking-tight">New Transfer</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StatusBadge status={status} />
            {locked && <Badge variant="secondary">Transfer Request Sent (simulated)</Badge>}
          </div>
        </div>
        <div className="text-right space-y-1">
          <p className="text-sm text-muted-foreground">Total Amount</p>
          <p className="text-3xl font-semibold">{formatCurrency(totalAmount)}</p>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>Header</CardTitle>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-col gap-1">
              <p className="text-xs text-muted-foreground">Request Date</p>
              <Input
                type="date"
                value={requestDate}
                disabled={locked}
                onChange={(e) => setRequestDate(e.target.value)}
              />
            </div>
            <div className="flex items-end gap-2">
              <Button variant="outline" disabled={locked} onClick={addLine}>
                Add Expense
              </Button>
              <Button onClick={sendTransfer} disabled={locked}>
                Send Transfer Request
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking</TableHead>
                <TableHead>Lead Traveler</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Lodge / Camp Name</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment Type</TableHead>
                <TableHead>Notes</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.map((line) => (
                <TableRow key={line.tempId}>
                  <TableCell className="min-w-[180px]">
                    <Select
                      value={line.bookingId}
                      disabled={locked}
                      onValueChange={(value) => {
                        const booking = bookings.find((b) => b.id === value);
                        updateLine(line.tempId, {
                          bookingId: value,
                          leadTravelerLastName: booking?.leadTravelerLastName ?? "",
                        });
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select booking" />
                      </SelectTrigger>
                      <SelectContent>
                        {bookings.map((booking) => (
                          <SelectItem key={booking.id} value={booking.id}>
                            {booking.id} — {booking.leadTravelerLastName} ({booking.startDate})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>{line.leadTravelerLastName || "—"}</TableCell>
                  <TableCell className="min-w-[180px]">
                    <Select
                      value={line.category}
                      disabled={locked}
                      onValueChange={(value) => updateLine(line.tempId, { category: value as EditableLine["category"] })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Lodges / Camps">Lodges / Camps</SelectItem>
                        <SelectItem value="Guide / Vehicle">Guide / Vehicle</SelectItem>
                        <SelectItem value="Park Entry & Activities">Park Entry & Activities</SelectItem>
                        <SelectItem value="Misc">Misc</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Input
                      value={line.lodgeCampName ?? ""}
                      disabled={locked || line.category !== "Lodges / Camps"}
                      onChange={(e) => updateLine(line.tempId, { lodgeCampName: e.target.value })}
                      placeholder="Only for Lodges / Camps"
                    />
                  </TableCell>
                  <TableCell className="max-w-[140px]">
                    <Input
                      type="number"
                      value={line.amount}
                      disabled={locked}
                      onChange={(e) => updateLine(line.tempId, { amount: Number(e.target.value) || 0 })}
                    />
                  </TableCell>
                  <TableCell className="min-w-[150px]">
                    <Select
                      value={line.paymentType}
                      disabled={locked}
                      onValueChange={(value) =>
                        updateLine(line.tempId, { paymentType: value as EditableLine["paymentType"] })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Deposit">Deposit</SelectItem>
                        <SelectItem value="Final">Final</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Input
                      value={line.notes ?? ""}
                      disabled={locked}
                      onChange={(e) => updateLine(line.tempId, { notes: e.target.value })}
                      placeholder="Notes"
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={locked || expenses.length === 1}
                      onClick={() => removeLine(line.tempId)}
                    >
                      Remove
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

function createEmptyLine(tempId: string): EditableLine {
  return {
    tempId,
    id: tempId,
    bookingId: "",
    leadTravelerLastName: "",
    category: "Lodges / Camps",
    amount: 0,
    paymentType: "Deposit",
    notes: "",
  };
}


