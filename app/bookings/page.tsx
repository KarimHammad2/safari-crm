"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge";
import {
  bookings as initialBookings,
  Booking,
  BookingStatus,
  addBooking,
  countTravelers,
  getBookingStatus,
} from "@/lib/mockData";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const statusFilters: Array<BookingStatus | "all"> = ["upcoming", "running", "past", "all"];

export default function BookingsPage() {
  return (
    <Suspense fallback={<div className="flex h-32 items-center justify-center text-sm text-muted-foreground">Loading bookings...</div>}>
      <BookingsContent />
    </Suspense>
  );
}

function BookingsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [allBookings, setAllBookings] = useState<Booking[]>(initialBookings);
  const [form, setForm] = useState({
    leadTravelerLastName: "",
    startDate: "",
    endDate: "",
    country: "",
  });
  const queryStatus = searchParams.get("status") as BookingStatus | null;
  const activeStatus: BookingStatus | "all" =
    statusFilters.includes(queryStatus ?? "all") && queryStatus ? queryStatus : "all";

  const filteredBookings = useMemo(() => {
    const byStatus =
      activeStatus === "all"
        ? allBookings
        : allBookings.filter((booking) => getBookingStatus(booking) === activeStatus);
    return [...byStatus].sort(
      (a, b) =>
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
    );
  }, [activeStatus, allBookings]);

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete("status");
    } else {
      params.set("status", value);
    }
    router.replace(`/bookings?${params.toString()}`, { scroll: false });
  };

  const handleAdd = () => {
    if (!form.leadTravelerLastName || !form.startDate || !form.endDate || !form.country) return;
    const created = addBooking(form);
    setAllBookings((prev) => [...prev, created]);
    setForm({ leadTravelerLastName: "", startDate: "", endDate: "", country: "" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Bookings</p>
          <h1 className="text-2xl font-semibold tracking-tight">All journeys</h1>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Booking</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Booking</DialogTitle>
              <DialogDescription>Create a quick booking shell for tracking.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-3 py-2">
              <div className="grid gap-1">
                <span className="text-sm text-muted-foreground">Lead Traveler Last Name</span>
                <Input
                  value={form.leadTravelerLastName}
                  onChange={(e) => setForm((p) => ({ ...p, leadTravelerLastName: e.target.value }))}
                  placeholder="e.g. Patel"
                />
              </div>
              <div className="grid gap-1">
                <span className="text-sm text-muted-foreground">Country</span>
                <Input
                  value={form.country}
                  onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
                  placeholder="Kenya"
                />
              </div>
              <div className="grid gap-1">
                <span className="text-sm text-muted-foreground">Start Date</span>
                <Input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => setForm((p) => ({ ...p, startDate: e.target.value }))}
                />
              </div>
              <div className="grid gap-1">
                <span className="text-sm text-muted-foreground">End Date</span>
                <Input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => setForm((p) => ({ ...p, endDate: e.target.value }))}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                onClick={handleAdd}
                disabled={!form.leadTravelerLastName || !form.startDate || !form.endDate || !form.country}
              >
                Save
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>Filter by status</CardTitle>
          <Tabs value={activeStatus} onValueChange={handleChange}>
            <TabsList>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="running">Running</TabsTrigger>
              <TabsTrigger value="past">Past</TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead>Lead Traveler</TableHead>
                  <TableHead>Country</TableHead>
                  <TableHead>Travelers</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell>{booking.startDate}</TableCell>
                    <TableCell>{booking.endDate}</TableCell>
                    <TableCell>{booking.leadTravelerLastName}</TableCell>
                    <TableCell>{booking.country}</TableCell>
                    <TableCell>{countTravelers(booking)}</TableCell>
                    <TableCell>
                      <StatusBadge status={getBookingStatus(booking)} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="secondary" asChild size="sm">
                          <Link href={`/bookings/${booking.id}`}>Open</Link>
                        </Button>
                        <Button variant="outline" asChild size="sm">
                          <Link href={`/bookings/${booking.id}/operations`}>Ops</Link>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


