export type BookingStatus = "upcoming" | "running" | "past";

export interface Traveler {
  id: string;
  firstName: string;
  lastName: string;
  dob: string;
  email: string;
  phone: string;
}

export interface Group {
  id: string;
  name: string;
  travelers: Traveler[];
}

export interface SafariDay {
  dayNumber: number;
  date: string;
  location: string;
  lodgeCamp: string;
  morningActivity?: string;
  middayActivity?: string;
  afternoonActivity?: string;
  otherActivities?: string;
  mealPlan?: string;
  drinkPlan?: string;
}

export interface BookingPaymentSchedule {
  safariRate: number;
  deposit: number;
  payment90: number;
  payment45: number;
}

export interface BookingTask {
  id: string;
  name: string;
  assignedTo: string;
  status: "open" | "completed";
  dueDate: string;
}

export interface FlightSegment {
  airport: string;
  flightNumber: string;
  date: string;
  time: string;
  notes?: string;
}

export interface TravelerFlightInfo {
  travelerId: string;
  arrival?: FlightSegment;
  departure?: FlightSegment;
}

export type DocumentCategory =
  | "Flight Itineraries"
  | "Lodge / Camp Reservations"
  | "Passports"
  | "Miscellaneous";

export interface BookingDocument {
  id: string;
  name: string;
  category: DocumentCategory;
  uploadedAt: string;
}

export interface LedgerEntry {
  id: string;
  date: string;
  description: string;
  amount: number;
  runningBalance: number;
  reference?: string;
}

export type RoomType = "Double" | "Triple" | "Single" | "Family" | "Other";

export interface RoomOccupancyBreakdown {
  roomType: RoomType;
  adults: number;
  children12To17: number;
  children2To11: number;
  childrenUnder2: number;
}

export interface ActivityLogEntry {
  id: string;
  date: string;
  teamMember: string;
  notes: string;
}

export interface Booking {
  id: string;
  leadTravelerLastName: string;
  startDate: string;
  endDate: string;
  status: BookingStatus;
  groups: Group[];
  safariPlan: SafariDay[];
  payments: Record<string, BookingPaymentSchedule>;
  checklist: BookingTask[];
  flights: TravelerFlightInfo[];
  documents: BookingDocument[];
  ledger: LedgerEntry[];
  rooms: RoomOccupancyBreakdown[];
  activityLog: ActivityLogEntry[];
  country: string;
  guides: string[];
}

export interface Task {
  id: string;
  title: string;
  assignedTo: string;
  createdBy: string;
  status: "open" | "completed";
  dueDate: string;
}

export type TransferStatus =
  | "Draft"
  | "Sent"
  | "Transfer Completed"
  | "Vendor Payments Completed";

export interface TransferExpenseLine {
  id: string;
  bookingId: string;
  leadTravelerLastName: string;
  category:
    | "Lodges / Camps"
    | "Guide / Vehicle"
    | "Park Entry & Activities"
    | "Misc";
  lodgeCampName?: string;
  amount: number;
  paymentType: "Deposit" | "Final" | "Other";
  notes?: string;
}

export interface TransferRequest {
  id: string;
  requestDate: string;
  status: TransferStatus;
  createdBy: string;
  expenses: TransferExpenseLine[];
  totalAmount: number;
}

export const CURRENT_USER = "current.user";

const today = new Date("2026-01-07");

const travelers = {
  amari: {
    id: "t1",
    firstName: "Amari",
    lastName: "Johnson",
    dob: "1985-03-12",
    email: "amari.johnson@example.com",
    phone: "+1 (415) 555-1010",
  },
  lina: {
    id: "t2",
    firstName: "Lina",
    lastName: "Johnson",
    dob: "1987-11-22",
    email: "lina.johnson@example.com",
    phone: "+1 (415) 555-2121",
  },
  zeke: {
    id: "t3",
    firstName: "Zeke",
    lastName: "Johnson",
    dob: "2013-04-03",
    email: "zeke.johnson@example.com",
    phone: "+1 (415) 555-3232",
  },
  ella: {
    id: "t4",
    firstName: "Ella",
    lastName: "Mendez",
    dob: "1991-05-17",
    email: "ella.mendez@example.com",
    phone: "+44 20 7946 0011",
  },
  ruben: {
    id: "t5",
    firstName: "Ruben",
    lastName: "Mendez",
    dob: "1990-02-02",
    email: "ruben.mendez@example.com",
    phone: "+44 20 7946 2211",
  },
  sofi: {
    id: "t6",
    firstName: "Sofia",
    lastName: "Wang",
    dob: "1982-09-10",
    email: "sofia.wang@example.com",
    phone: "+61 2 5550 9090",
  },
  theo: {
    id: "t7",
    firstName: "Theo",
    lastName: "Wang",
    dob: "2010-12-01",
    email: "theo.wang@example.com",
    phone: "+61 2 5550 1010",
  },
  maya: {
    id: "t8",
    firstName: "Maya",
    lastName: "Okoro",
    dob: "1996-07-30",
    email: "maya.okoro@example.com",
    phone: "+254 712 555 121",
  },
  iman: {
    id: "t9",
    firstName: "Iman",
    lastName: "Okoro",
    dob: "1995-02-17",
    email: "iman.okoro@example.com",
    phone: "+254 712 555 221",
  },
};

export const bookings: Booking[] = [
  {
    id: "BKG-1001",
    leadTravelerLastName: "Johnson",
    startDate: "2026-02-18",
    endDate: "2026-02-28",
    status: "upcoming",
    country: "Tanzania",
    guides: ["Hassan K", "Grace M"],
    groups: [
      {
        id: "g1",
        name: "Family",
        travelers: [travelers.amari, travelers.lina, travelers.zeke],
      },
    ],
    safariPlan: [
      {
        dayNumber: 1,
        date: "2026-02-18",
        location: "Arusha",
        lodgeCamp: "Rivertrees Country Inn",
        morningActivity: "Arrival + rest",
        afternoonActivity: "Coffee estate walk",
        mealPlan: "Dinner",
        drinkPlan: "House drinks",
      },
      {
        dayNumber: 2,
        date: "2026-02-19",
        location: "Tarangire",
        lodgeCamp: "Nimali Tarangire",
        morningActivity: "Game drive",
        afternoonActivity: "Bush sundowners",
        mealPlan: "Full board",
      },
    ],
    payments: {
      [travelers.amari.id]: {
        safariRate: 6200,
        deposit: 1550,
        payment90: 1550,
        payment45: 3100,
      },
      [travelers.lina.id]: {
        safariRate: 6200,
        deposit: 1550,
        payment90: 1550,
        payment45: 3100,
      },
      [travelers.zeke.id]: {
        safariRate: 4100,
        deposit: 1025,
        payment90: 1025,
        payment45: 2050,
      },
    },
    checklist: [
      {
        id: "chk-1",
        name: "Collect passport scans",
        assignedTo: "ops.lead",
        status: "open",
        dueDate: "2026-01-25",
      },
      {
        id: "chk-2",
        name: "Confirm dietary needs",
        assignedTo: CURRENT_USER,
        status: "completed",
        dueDate: "2026-01-22",
      },
    ],
    flights: [
      {
        travelerId: travelers.amari.id,
        arrival: {
          airport: "JRO",
          flightNumber: "KQ420",
          date: "2026-02-18",
          time: "10:15",
          notes: "Via NBO",
        },
        departure: {
          airport: "JRO",
          flightNumber: "KQ421",
          date: "2026-02-28",
          time: "18:05",
        },
      },
      {
        travelerId: travelers.lina.id,
        arrival: {
          airport: "JRO",
          flightNumber: "KQ420",
          date: "2026-02-18",
          time: "10:15",
        },
        departure: {
          airport: "JRO",
          flightNumber: "KQ421",
          date: "2026-02-28",
          time: "18:05",
        },
      },
      {
        travelerId: travelers.zeke.id,
        arrival: {
          airport: "JRO",
          flightNumber: "KQ420",
          date: "2026-02-18",
          time: "10:15",
        },
      },
    ],
    documents: [
      {
        id: "doc-1",
        name: "Passport - Amari",
        category: "Passports",
        uploadedAt: "2025-12-12",
      },
      {
        id: "doc-2",
        name: "Tarangire lodge voucher",
        category: "Lodge / Camp Reservations",
        uploadedAt: "2026-01-02",
      },
    ],
    ledger: [
      {
        id: "led-1",
        date: "2025-12-10",
        description: "Deposit received",
        amount: 4125,
        runningBalance: 4125,
      },
      {
        id: "led-2",
        date: "2026-01-05",
        description: "Vendor deposit paid",
        amount: -2200,
        runningBalance: 1925,
      },
    ],
    rooms: [
      {
        roomType: "Family",
        adults: 2,
        children12To17: 0,
        children2To11: 1,
        childrenUnder2: 0,
      },
    ],
    activityLog: [
      {
        id: "al-1",
        date: "2026-01-04",
        teamMember: "Grace M",
        notes: "Confirmed Arusha arrival transfer.",
      },
      {
        id: "al-2",
        date: "2026-01-06",
        teamMember: CURRENT_USER,
        notes: "Dietary requirements shared with Nimali Tarangire.",
      },
    ],
  },
  {
    id: "BKG-1002",
    leadTravelerLastName: "Mendez",
    startDate: "2026-01-03",
    endDate: "2026-01-12",
    status: "running",
    country: "Kenya",
    guides: ["Peter O"],
    groups: [
      {
        id: "g2",
        name: "Couple",
        travelers: [travelers.ella, travelers.ruben],
      },
    ],
    safariPlan: [
      {
        dayNumber: 1,
        date: "2026-01-03",
        location: "Nairobi",
        lodgeCamp: "Hemingways Nairobi",
        morningActivity: "Arrival",
        afternoonActivity: "Giraffe Center visit",
        mealPlan: "Breakfast",
      },
      {
        dayNumber: 2,
        date: "2026-01-04",
        location: "Maasai Mara",
        lodgeCamp: "Angama Mara",
        morningActivity: "Fly to Mara",
        afternoonActivity: "Evening game drive",
        mealPlan: "Full board",
      },
    ],
    payments: {
      [travelers.ella.id]: {
        safariRate: 7800,
        deposit: 1950,
        payment90: 1950,
        payment45: 3900,
      },
      [travelers.ruben.id]: {
        safariRate: 7800,
        deposit: 1950,
        payment90: 1950,
        payment45: 3900,
      },
    },
    checklist: [
      {
        id: "chk-3",
        name: "Confirm bush breakfast",
        assignedTo: "chef.liaison",
        status: "open",
        dueDate: "2026-01-08",
      },
    ],
    flights: [
      {
        travelerId: travelers.ella.id,
        arrival: {
          airport: "NBO",
          flightNumber: "BA65",
          date: "2026-01-03",
          time: "06:40",
        },
        departure: {
          airport: "NBO",
          flightNumber: "BA64",
          date: "2026-01-12",
          time: "23:15",
        },
      },
    ],
    documents: [
      {
        id: "doc-3",
        name: "Angama confirmation",
        category: "Lodge / Camp Reservations",
        uploadedAt: "2025-12-05",
      },
    ],
    ledger: [
      {
        id: "led-3",
        date: "2025-11-20",
        description: "Deposit received",
        amount: 3900,
        runningBalance: 3900,
      },
      {
        id: "led-4",
        date: "2025-12-28",
        description: "Final payment received",
        amount: 11700,
        runningBalance: 15600,
      },
      {
        id: "led-5",
        date: "2026-01-02",
        description: "Vendor payments issued",
        amount: -7200,
        runningBalance: 8400,
      },
    ],
    rooms: [
      {
        roomType: "Double",
        adults: 2,
        children12To17: 0,
        children2To11: 0,
        childrenUnder2: 0,
      },
    ],
    activityLog: [
      {
        id: "al-3",
        date: "2026-01-02",
        teamMember: "Peter O",
        notes: "Met guests at Wilson for flight to Mara.",
      },
    ],
  },
  {
    id: "BKG-1003",
    leadTravelerLastName: "Wang",
    startDate: "2025-12-05",
    endDate: "2025-12-15",
    status: "past",
    country: "Botswana",
    guides: ["Naledi P"],
    groups: [
      {
        id: "g3",
        name: "Family Friends",
        travelers: [travelers.sofi, travelers.theo],
      },
    ],
    safariPlan: [
      {
        dayNumber: 1,
        date: "2025-12-05",
        location: "Okavango Delta",
        lodgeCamp: "Little Vumbura",
        morningActivity: "Mokoro",
        afternoonActivity: "Game drive",
        mealPlan: "Full board",
      },
    ],
    payments: {
      [travelers.sofi.id]: {
        safariRate: 9100,
        deposit: 2275,
        payment90: 2275,
        payment45: 4550,
      },
      [travelers.theo.id]: {
        safariRate: 6500,
        deposit: 1625,
        payment90: 1625,
        payment45: 3250,
      },
    },
    checklist: [
      {
        id: "chk-4",
        name: "Post-trip feedback request",
        assignedTo: CURRENT_USER,
        status: "completed",
        dueDate: "2025-12-20",
      },
    ],
    flights: [
      {
        travelerId: travelers.sofi.id,
        departure: {
          airport: "MUB",
          flightNumber: "SA8303",
          date: "2025-12-15",
          time: "14:10",
        },
      },
    ],
    documents: [
      {
        id: "doc-4",
        name: "Final Itinerary",
        category: "Miscellaneous",
        uploadedAt: "2025-11-10",
      },
    ],
    ledger: [
      {
        id: "led-6",
        date: "2025-10-01",
        description: "Deposit received",
        amount: 3900,
        runningBalance: 3900,
      },
      {
        id: "led-7",
        date: "2025-11-20",
        description: "Final balance received",
        amount: 11700,
        runningBalance: 15600,
      },
      {
        id: "led-8",
        date: "2025-11-25",
        description: "Vendor settlement",
        amount: -8200,
        runningBalance: 7400,
      },
    ],
    rooms: [
      {
        roomType: "Double",
        adults: 2,
        children12To17: 0,
        children2To11: 0,
        childrenUnder2: 0,
      },
    ],
    activityLog: [
      {
        id: "al-4",
        date: "2025-12-16",
        teamMember: "Naledi P",
        notes: "Guests departed MUB, noted excellent sightings.",
      },
    ],
  },
  {
    id: "BKG-1004",
    leadTravelerLastName: "Okoro",
    startDate: "2026-03-10",
    endDate: "2026-03-20",
    status: "upcoming",
    country: "Namibia",
    guides: ["Jonas L"],
    groups: [
      {
        id: "g4",
        name: "Sisters",
        travelers: [travelers.maya, travelers.iman],
      },
    ],
    safariPlan: [
      {
        dayNumber: 1,
        date: "2026-03-10",
        location: "Windhoek",
        lodgeCamp: "Olive Exclusive",
        morningActivity: "Arrival",
        afternoonActivity: "City highlights",
        mealPlan: "Breakfast",
      },
    ],
    payments: {
      [travelers.maya.id]: {
        safariRate: 5400,
        deposit: 1350,
        payment90: 1350,
        payment45: 2700,
      },
      [travelers.iman.id]: {
        safariRate: 5400,
        deposit: 1350,
        payment90: 1350,
        payment45: 2700,
      },
    },
    checklist: [
      {
        id: "chk-5",
        name: "Confirm balloon safari slot",
        assignedTo: "vendor.team",
        status: "open",
        dueDate: "2026-02-15",
      },
    ],
    flights: [
      {
        travelerId: travelers.maya.id,
        arrival: {
          airport: "WDH",
          flightNumber: "LH8462",
          date: "2026-03-10",
          time: "09:40",
        },
      },
    ],
    documents: [
      {
        id: "doc-5",
        name: "Passport - Maya",
        category: "Passports",
        uploadedAt: "2026-01-03",
      },
    ],
    ledger: [
      {
        id: "led-9",
        date: "2026-01-02",
        description: "Deposit received",
        amount: 2700,
        runningBalance: 2700,
      },
    ],
    rooms: [
      {
        roomType: "Double",
        adults: 2,
        children12To17: 0,
        children2To11: 0,
        childrenUnder2: 0,
      },
    ],
    activityLog: [
      {
        id: "al-5",
        date: "2026-01-05",
        teamMember: CURRENT_USER,
        notes: "Shared preliminary flight options with guests.",
      },
    ],
  },
];

export const tasks: Task[] = [
  {
    id: "task-1",
    title: "Send updated safari plan to Johnson family",
    assignedTo: CURRENT_USER,
    createdBy: "planner.a",
    status: "open",
    dueDate: "2026-01-10",
  },
  {
    id: "task-2",
    title: "Upload Angama invoices",
    assignedTo: "finance.team",
    createdBy: CURRENT_USER,
    status: "open",
    dueDate: "2026-01-09",
  },
  {
    id: "task-3",
    title: "Confirm balloon safari slots",
    assignedTo: "vendor.team",
    createdBy: "planner.a",
    status: "completed",
    dueDate: "2026-01-11",
  },
  {
    id: "task-4",
    title: "Check special diets for Okoro sisters",
    assignedTo: CURRENT_USER,
    createdBy: "ops.support",
    status: "open",
    dueDate: "2026-01-12",
  },
  {
    id: "task-5",
    title: "Archive Wang trip documents",
    assignedTo: "ops.support",
    createdBy: CURRENT_USER,
    status: "completed",
    dueDate: "2025-12-30",
  },
];

export const transferRequests: TransferRequest[] = [
  {
    id: "TR-2301",
    requestDate: "2026-01-06",
    status: "Sent",
    createdBy: "finance.team",
    expenses: [
      {
        id: "exp-1",
        bookingId: "BKG-1001",
        leadTravelerLastName: "Johnson",
        category: "Lodges / Camps",
        lodgeCampName: "Nimali Tarangire",
        amount: 2200,
        paymentType: "Deposit",
      },
      {
        id: "exp-2",
        bookingId: "BKG-1002",
        leadTravelerLastName: "Mendez",
        category: "Guide / Vehicle",
        amount: 1400,
        paymentType: "Final",
        notes: "Driver gratuity incl.",
      },
    ],
    totalAmount: 3600,
  },
  {
    id: "TR-2302",
    requestDate: "2025-12-18",
    status: "Vendor Payments Completed",
    createdBy: "finance.team",
    expenses: [
      {
        id: "exp-3",
        bookingId: "BKG-1003",
        leadTravelerLastName: "Wang",
        category: "Park Entry & Activities",
        amount: 1800,
        paymentType: "Final",
      },
    ],
    totalAmount: 1800,
  },
];

function nextRunningBalance(ledger: LedgerEntry[], delta: number) {
  const last = ledger.at(-1)?.runningBalance ?? 0;
  return last + delta;
}

export function getBookingStatus(booking: Booking, referenceDate = today): BookingStatus {
  const start = new Date(booking.startDate);
  const end = new Date(booking.endDate);
  if (referenceDate < start) return "upcoming";
  if (referenceDate > end) return "past";
  return "running";
}

export function summarizeBookingStatuses(
  list: Booking[],
  referenceDate = today,
): Record<BookingStatus, number> {
  return list.reduce(
    (acc, booking) => {
      const status = getBookingStatus(booking, referenceDate);
      acc[status] += 1;
      return acc;
    },
    { upcoming: 0, running: 0, past: 0 } as Record<BookingStatus, number>,
  );
}

export function countTravelers(booking: Booking): number {
  return booking.groups.reduce((sum, group) => sum + group.travelers.length, 0);
}

export function summarizeTasks(list: Task[], currentUser = CURRENT_USER) {
  const isOpen = (task: Task) => task.status === "open";

  const assignedToMe = list.filter((task) => isOpen(task) && task.assignedTo === currentUser).length;
  const assignedByMe = list.filter(
    (task) => isOpen(task) && task.createdBy === currentUser && task.assignedTo !== currentUser,
  ).length;
  return { assignedToMe, assignedByMe };
}

export function getUpcomingBookings(
  list: Booking[],
  referenceDate = today,
  limit = 10,
): Booking[] {
  return list
    .filter((booking) => getBookingStatus(booking, referenceDate) === "upcoming")
    .sort(
      (a, b) =>
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
    )
    .slice(0, limit);
}

export function findBooking(id: string): Booking | undefined {
  return bookings.find((booking) => booking.id === id);
}

export function findTransfer(id: string): TransferRequest | undefined {
  return transferRequests.find((tr) => tr.id === id);
}

export function addBooking(input: {
  leadTravelerLastName: string;
  startDate: string;
  endDate: string;
  country: string;
  guides?: string[];
  travelers?: Traveler[];
}): Booking {
  const travelerList =
    input.travelers && input.travelers.length
      ? input.travelers
      : [
          {
            id: `t-${Date.now()}`,
            firstName: "Lead",
            lastName: input.leadTravelerLastName,
            dob: "1990-01-01",
            email: "lead@example.com",
            phone: "+1 (555) 010-0000",
          },
        ];

  const booking: Booking = {
    id: `BKG-${Math.floor(Math.random() * 9000 + 1000)}`,
    leadTravelerLastName: input.leadTravelerLastName,
    startDate: input.startDate,
    endDate: input.endDate,
    status: "upcoming",
    country: input.country,
    guides: input.guides ?? [],
    groups: [
      {
        id: `g-${Date.now()}`,
        name: "Group 1",
        travelers: travelerList,
      },
    ],
    safariPlan: [],
    payments: {},
    checklist: [],
    flights: [],
    documents: [],
    ledger: [],
    rooms: [],
    activityLog: [],
  };

  booking.status = getBookingStatus(booking);
  bookings.push(booking);
  return booking;
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function calculateTransferTotal(expenses: TransferExpenseLine[]) {
  return expenses.reduce((sum, line) => sum + (Number(line.amount) || 0), 0);
}

export function addTransferRequest(input: {
  requestDate: string;
  expenses: TransferExpenseLine[];
  createdBy?: string;
}): TransferRequest {
  const cleanExpenses = input.expenses.map((exp, idx) => ({
    ...exp,
    id: exp.id || `exp-${Date.now()}-${idx}`,
  }));
  const transfer: TransferRequest = {
    id: `TR-${Math.floor(Math.random() * 9000 + 1000)}`,
    requestDate: input.requestDate,
    status: "Sent",
    createdBy: input.createdBy ?? CURRENT_USER,
    expenses: cleanExpenses,
    totalAmount: calculateTransferTotal(cleanExpenses),
  };
  transferRequests.unshift(transfer);
  return transfer;
}

export function updateTransferStatus(
  id: string,
  status: TransferStatus,
): TransferRequest | undefined {
  const transfer = transferRequests.find((tr) => tr.id === id);
  if (!transfer) return;
  transfer.status = status;
  return transfer;
}

export function completeVendorPaymentsAndPostLedgers(
  id: string,
): TransferRequest | undefined {
  const transfer = transferRequests.find((tr) => tr.id === id);
  if (!transfer) return;
  transfer.status = "Vendor Payments Completed";

  transfer.expenses.forEach((expense, idx) => {
    const booking = findBooking(expense.bookingId);
    if (!booking) return;
    const amount = -Math.abs(Number(expense.amount) || 0);
    const runningBalance = nextRunningBalance(booking.ledger, amount);
    booking.ledger.push({
      id: `led-tr-${id}-${idx}`,
      date: transfer.requestDate,
      description: `${expense.category}${expense.lodgeCampName ? `: ${expense.lodgeCampName}` : ""}`,
      amount,
      runningBalance,
      reference: id,
    });
  });

  return transfer;
}


