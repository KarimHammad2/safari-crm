"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/status-badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Booking,
  BookingDocument,
  BookingPaymentSchedule,
  BookingTask,
  CURRENT_USER,
  DocumentCategory,
  TravelerFlightInfo,
  formatCurrency,
  findBooking,
  getBookingStatus,
} from "@/lib/mockData";

type PaymentState = Record<string, BookingPaymentSchedule>;
type FlightField = "airport" | "flightNumber" | "date" | "time" | "notes";
type FlightDirection = "arrival" | "departure";

export default function BookingOperationsPage() {
  const params = useParams();
  const bookingId = params?.id as string;
  const booking = findBooking(bookingId);

  if (!booking) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Booking not found</h1>
        <p className="text-muted-foreground">We could not locate booking {bookingId}.</p>
      </div>
    );
  }

  return <BookingOperations booking={booking} />;
}

function BookingOperations({ booking }: { booking: Booking }) {
  const [payments, setPayments] = useState<PaymentState>(() => seedPayments(booking));
  const [checklist, setChecklist] = useState<BookingTask[]>(
    booking.checklist.length ? booking.checklist : generateChecklistTemplate(booking.startDate),
  );
  const [documents, setDocuments] = useState<BookingDocument[]>(booking.documents);
  const [activityLog, setActivityLog] = useState(booking.activityLog);
  const [newNote, setNewNote] = useState("");
  const [docForm, setDocForm] = useState<{ name: string; category: DocumentCategory | "" }>({
    name: "",
    category: "",
  });
  const [flights, setFlights] = useState<TravelerFlightInfo[]>(() => seedFlights(booking));

  const travelers = useMemo(
    () => booking.groups.flatMap((group) => group.travelers),
    [booking.groups],
  );
  const travelerMap = useMemo(
    () => Object.fromEntries(travelers.map((t) => [t.id, t])),
    [travelers],
  );

  const handleRateChange = (travelerId: string, rate: number) => {
    if (!Number.isFinite(rate)) return;
    setPayments((prev) => ({
      ...prev,
      [travelerId]: calculatePayments(rate),
    }));
  };

  const toggleTask = (taskId: string) => {
    setChecklist((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, status: task.status === "open" ? "completed" : "open" }
          : task,
      ),
    );
  };

  const updateFlight = (
    travelerId: string,
    direction: FlightDirection,
    field: FlightField,
    value: string,
  ) => {
    setFlights((prev) =>
      prev.map((entry) =>
        entry.travelerId === travelerId
          ? {
              ...entry,
              [direction]: {
                ...(entry[direction] ?? { airport: "", flightNumber: "", date: "", time: "", notes: "" }),
                [field]: value,
              },
            }
          : entry,
      ),
    );
  };

  const addDocument = () => {
    if (!docForm.name || !docForm.category) return;
    const newDoc: BookingDocument = {
      id: `doc-${documents.length + 10}`,
      name: docForm.name,
      category: docForm.category,
      uploadedAt: new Date().toISOString().split("T")[0],
    };
    setDocuments((prev) => [newDoc, ...prev]);
    setDocForm({ name: "", category: "" });
  };

  const addNote = () => {
    if (!newNote.trim()) return;
    const entry = {
      id: `al-${activityLog.length + 10}`,
      date: new Date().toISOString().split("T")[0],
      teamMember: "current.user",
      notes: newNote.trim(),
    };
    setActivityLog((prev) => [entry, ...prev]);
    setNewNote("");
  };

  const runningProfit = booking.ledger.at(-1)?.runningBalance ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{booking.country}</p>
          <h1 className="text-3xl font-semibold tracking-tight">
            {booking.leadTravelerLastName} — {booking.startDate} → {booking.endDate}
          </h1>
          <div className="mt-2 flex items-center gap-2">
            <StatusBadge status={getBookingStatus(booking)} />
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              {booking.guides.map((guide) => (
                <Badge variant="secondary" key={guide}>
                  {guide}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="cost-rate" className="w-full">
        <TabsList className="flex flex-wrap justify-start">
          <TabsTrigger value="cost-rate">Cost & Rate</TabsTrigger>
          <TabsTrigger value="checklist">Master Checklist</TabsTrigger>
          <TabsTrigger value="flights">Arrival / Departure</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="ledger">Ledger</TabsTrigger>
          <TabsTrigger value="rooms">Rooms</TabsTrigger>
          <TabsTrigger value="activity">Communication / Activity Log</TabsTrigger>
        </TabsList>

        <TabsContent value="cost-rate">
          <Card>
            <CardHeader>
              <CardTitle>Cost and Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Group</TableHead>
                      <TableHead>Traveler</TableHead>
                      <TableHead>Safari Rate</TableHead>
                      <TableHead>Deposit (25%)</TableHead>
                      <TableHead>90-Day Payment</TableHead>
                      <TableHead>45-Day Payment</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {Object.entries(payments).map(([travelerId, payment]) => {
                      const traveler = travelerMap[travelerId];
                      const groupName =
                        booking.groups.find((g) => g.travelers.some((t) => t.id === travelerId))?.name ?? "Group";
                      return (
                        <TableRow key={travelerId}>
                          <TableCell>{groupName}</TableCell>
                          <TableCell>{traveler ? `${traveler.firstName} ${traveler.lastName}` : travelerId}</TableCell>
                          <TableCell className="max-w-[180px]">
                            <Input
                              type="number"
                              value={payment.safariRate}
                              onChange={(e) => handleRateChange(travelerId, Number(e.target.value))}
                            />
                          </TableCell>
                          <TableCell>{formatCurrency(payment.deposit)}</TableCell>
                          <TableCell>{formatCurrency(payment.payment90)}</TableCell>
                          <TableCell>{formatCurrency(payment.payment45)}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="checklist">
          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle>Master Checklist</CardTitle>
              <Button variant="outline" onClick={() => setChecklist(generateChecklistTemplate(booking.startDate))}>
                Reset to standard template
              </Button>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Task</TableHead>
                    <TableHead>Assigned To</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Due Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {checklist.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell>{task.name}</TableCell>
                      <TableCell>{task.assignedTo}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch checked={task.status === "completed"} onCheckedChange={() => toggleTask(task.id)} />
                          <span className="text-sm capitalize">{task.status}</span>
                        </div>
                      </TableCell>
                      <TableCell>{task.dueDate}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="flights">
          <div className="grid gap-4 md:grid-cols-2">
            {flights.map((flight) => {
              const traveler = travelerMap[flight.travelerId];
              return (
                <Card key={flight.travelerId}>
                  <CardHeader>
                    <CardTitle>{traveler ? `${traveler.firstName} ${traveler.lastName}` : flight.travelerId}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FlightForm
                      title="Arrival"
                      segment={flight.arrival}
                      onChange={(field, value) => updateFlight(flight.travelerId, "arrival", field, value)}
                    />
                    <FlightForm
                      title="Departure"
                      segment={flight.departure}
                      onChange={(field, value) => updateFlight(flight.travelerId, "departure", field, value)}
                    />
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="documents">
          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle>Documents</CardTitle>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Upload Document</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Upload Document</DialogTitle>
                    <DialogDescription>Add a mock document entry</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3 py-2">
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Name</p>
                      <Input
                        value={docForm.name}
                        onChange={(e) => setDocForm((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g. Passport - Amari"
                      />
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Category</p>
                      <Select
                        value={docForm.category}
                        onValueChange={(value: DocumentCategory) =>
                          setDocForm((prev) => ({ ...prev, category: value }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Passports">Passports</SelectItem>
                          <SelectItem value="Flight Itineraries">Flight Itineraries</SelectItem>
                          <SelectItem value="Lodge / Camp Reservations">Lodge / Camp Reservations</SelectItem>
                          <SelectItem value="Miscellaneous">Miscellaneous</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">File</p>
                      <Input type="file" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={addDocument} disabled={!docForm.name || !docForm.category}>
                      Save
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              {documents.map((doc) => (
                <Card key={doc.id} className="border-dashed">
                  <CardHeader>
                    <CardTitle className="text-base">{doc.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between text-sm text-muted-foreground">
                    <Badge variant="secondary">{doc.category}</Badge>
                    <span>{doc.uploadedAt}</span>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ledger">
          <Card>
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle>Ledger</CardTitle>
              <div className="text-sm text-muted-foreground">
                Running profit: <span className="font-semibold text-foreground">{formatCurrency(runningProfit)}</span>
              </div>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Running Balance</TableHead>
                    <TableHead>Reference</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {booking.ledger.map((entry) => (
                    <TableRow key={entry.id}>
                      <TableCell>{entry.date}</TableCell>
                      <TableCell>{entry.description}</TableCell>
                      <TableCell className={entry.amount < 0 ? "text-red-600" : "text-green-700"}>
                        {formatCurrency(entry.amount)}
                      </TableCell>
                      <TableCell>{formatCurrency(entry.runningBalance)}</TableCell>
                      <TableCell>{entry.reference ?? "—"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rooms">
          <Card>
            <CardHeader>
              <CardTitle>Rooms</CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Room Type</TableHead>
                    <TableHead>Adults</TableHead>
                    <TableHead>Children 12–17</TableHead>
                    <TableHead>Children 2–11</TableHead>
                    <TableHead>Under 2</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {booking.rooms.map((room, idx) => (
                    <TableRow key={`${room.roomType}-${idx}`}>
                      <TableCell>{room.roomType}</TableCell>
                      <TableCell>{room.adults}</TableCell>
                      <TableCell>{room.children12To17}</TableCell>
                      <TableCell>{room.children2To11}</TableCell>
                      <TableCell>{room.childrenUnder2}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle>Communication / Activity Log</CardTitle>
              <div className="flex gap-2">
                <Input
                  placeholder="Add an internal note"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                />
                <Button onClick={addNote}>Add Note</Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {activityLog.map((entry) => (
                <Card key={entry.id} className="border-dashed">
                  <CardHeader className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                    <CardTitle className="text-base">{entry.teamMember}</CardTitle>
                    <span className="text-sm text-muted-foreground">{entry.date}</span>
                  </CardHeader>
                  <CardContent className="text-sm whitespace-pre-wrap">{entry.notes}</CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function FlightForm({
  title,
  segment,
  onChange,
}: {
  title: string;
  segment?: TravelerFlightInfo["arrival"];
  onChange: (field: FlightField, value: string) => void;
}) {
  return (
    <div className="space-y-3 rounded-md border bg-card p-3">
      <p className="text-sm font-medium text-muted-foreground">{title}</p>
      <div className="grid gap-3 md:grid-cols-2">
        <Input
          placeholder="Airport"
          value={segment?.airport ?? ""}
          onChange={(e) => onChange("airport", e.target.value)}
        />
        <Input
          placeholder="Flight Number"
          value={segment?.flightNumber ?? ""}
          onChange={(e) => onChange("flightNumber", e.target.value)}
        />
        <Input type="date" value={segment?.date ?? ""} onChange={(e) => onChange("date", e.target.value)} />
        <Input type="time" value={segment?.time ?? ""} onChange={(e) => onChange("time", e.target.value)} />
        <Textarea
          className="md:col-span-2"
          placeholder="Comments / notes"
          value={segment?.notes ?? ""}
          onChange={(e) => onChange("notes", e.target.value)}
        />
      </div>
    </div>
  );
}

function calculatePayments(rate: number): BookingPaymentSchedule {
  const deposit = Math.round(rate * 0.25);
  const payment90 = deposit;
  const payment45 = rate - deposit - payment90;
  return {
    safariRate: rate,
    deposit,
    payment90,
    payment45,
  };
}

function seedPayments(booking: Booking): PaymentState {
  const payments: PaymentState = { ...booking.payments };
  booking.groups.forEach((group) => {
    group.travelers.forEach((traveler) => {
      if (!payments[traveler.id]) {
        payments[traveler.id] = calculatePayments(0);
      }
    });
  });
  return payments;
}

function seedFlights(booking: Booking): TravelerFlightInfo[] {
  const byTraveler = new Map<string, TravelerFlightInfo>();
  booking.groups.forEach((group) => {
    group.travelers.forEach((traveler) => {
      byTraveler.set(traveler.id, { travelerId: traveler.id });
    });
  });
  booking.flights.forEach((flight) => {
    byTraveler.set(flight.travelerId, { ...byTraveler.get(flight.travelerId), ...flight });
  });
  return Array.from(byTraveler.values());
}

function generateChecklistTemplate(startDate: string): BookingTask[] {
  const baseDate = new Date(startDate);
  const addDays = (days: number) => {
    const d = new Date(baseDate);
    d.setDate(d.getDate() - days);
    return d.toISOString().split("T")[0];
  };

  const template = [
    { name: "Collect passport scans", assignedTo: "ops.lead", offsetDays: 40 },
    { name: "Confirm dietary needs", assignedTo: CURRENT_USER, offsetDays: 35 },
    { name: "Finalize lodge confirmations", assignedTo: "vendor.team", offsetDays: 30 },
  ];

  return template.map((item, idx) => ({
    id: `tmpl-${idx}`,
    name: item.name,
    assignedTo: item.assignedTo,
    status: "open",
    dueDate: addDays(item.offsetDays),
  }));
}


