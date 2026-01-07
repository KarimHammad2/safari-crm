"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { SummaryCard } from "@/components/summary-card";
import {
  bookings,
  tasks,
  summarizeBookingStatuses,
  getUpcomingBookings,
  countTravelers,
  summarizeTasks,
} from "@/lib/mockData";

export default function DashboardPage() {
  const router = useRouter();
  const bookingCounts = summarizeBookingStatuses(bookings);
  const taskCounts = summarizeTasks(tasks);
  const upcoming = getUpcomingBookings(bookings);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">High-level overview</p>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <SummaryCard
          label="Upcoming Bookings"
          value={bookingCounts.upcoming}
          onClick={() => router.push("/bookings?status=upcoming")}
        />
        <SummaryCard
          label="Currently Running"
          value={bookingCounts.running}
          onClick={() => router.push("/bookings?status=running")}
        />
        <SummaryCard
          label="Past Bookings"
          value={bookingCounts.past}
          onClick={() => router.push("/bookings?status=past")}
        />
        <SummaryCard
          label="Tasks Assigned to Me"
          value={taskCounts.assignedToMe}
          onClick={() => router.push("/tasks?filter=assignedToMe")}
        />
        <SummaryCard
          label="Tasks I’ve Assigned"
          value={taskCounts.assignedByMe}
          onClick={() => router.push("/tasks?filter=assignedByMe")}
        />
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              Next 10 bookings by start date
            </p>
            <CardTitle className="text-lg">Upcoming Bookings</CardTitle>
          </div>
          <Button variant="outline" size="sm" onClick={() => router.push("/bookings?status=upcoming")}>
            View all
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Start Date</TableHead>
                  <TableHead>Lead Traveler</TableHead>
                  <TableHead>Travelers</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {upcoming.map((booking) => (
                  <TableRow
                    key={booking.id}
                    className="cursor-pointer"
                    onClick={() => router.push(`/bookings/${booking.id}`)}
                  >
                    <TableCell>{booking.startDate}</TableCell>
                    <TableCell>{booking.leadTravelerLastName}</TableCell>
                    <TableCell>{countTravelers(booking)}</TableCell>
                    <TableCell>{booking.endDate}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          router.push(`/bookings/${booking.id}`);
                        }}
                      >
                        Open <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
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

