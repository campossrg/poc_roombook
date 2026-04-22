export type BookingStatus =
  | "REQUESTED"
  | "CONFIRMED"
  | "REJECTED"
  | "IN_PROGRESS"
  | "CANCELLED"
  | "NO_SHOW"
  | "COMPLETED";

export type RuleErrorCode =
  | "MISSING_OR_INVALID_DATETIME"
  | "INVALID_TIME_RANGE"
  | "PAST_SLOT"
  | "OUTSIDE_ALLOWED_SCHEDULE"
  | "OVERLAP_DETECTED"
  | "MISSING_PARTICIPANT_COUNT"
  | "CAPACITY_EXCEEDED"
  | "INSUFFICIENT_PERMISSIONS"
  | "CHECK_IN_WINDOW_NOT_OPEN"
  | "CHECK_IN_WINDOW_EXPIRED"
  | "BOOKING_ALREADY_TERMINAL"
  | "BOOKING_NOT_CHECKED_IN"
  | "BOOKING_NOT_FOUND";

export type User = {
  id: string;
  fullName: string;
  email: string;
  role: "EMPLOYEE" | "ADMIN";
  permissions: string[];
  department: string;
  bookingScore: number;
  status: "ACTIVE" | "INACTIVE";
};

export type Room = {
  id: string;
  name: string;
  location: string;
  floor: string;
  capacity: number;
  amenities: string[];
  active: boolean;
  requiresApproval: boolean;
  operatingHours: {
    startHour: number;
    endHour: number;
  };
};

export type Booking = {
  id: string;
  roomId: string;
  requesterId: string;
  participantIds: string[];
  participantCount: number;
  startTime: string;
  endTime: string;
  purpose: string;
  status: BookingStatus;
  sourceChannel: "WEB" | "MOBILE" | "KIOSK";
  createdAt: string;
  updatedAt: string;
  checkedInAt?: string;
  cancelledAt?: string;
  completedAt?: string;
  rejectionReason?: string;
  noShowFlag: boolean;
};

export type Policy = {
  id: string;
  maxDurationHours: number;
  minNoticeMinutes: number;
  cancellationWindowMinutes: number;
  checkInOpenMinutesBeforeStart: number;
  checkInGraceMinutes: number;
};

export type AuditEvent = {
  id: string;
  bookingId: string;
  actorId: string;
  eventType: string;
  oldState?: BookingStatus;
  newState?: BookingStatus;
  timestamp: string;
  metadata?: Record<string, string>;
};

export type BookingDecision = {
  booking: Booking;
  auditEvents: AuditEvent[];
  notifications: string[];
  errorCode?: RuleErrorCode;
};

export type BookingSearchFilters = {
  start: string;
  end: string;
  capacity: number;
  location: string;
  amenity: string;
};

const NOW = new Date("2026-01-10T08:00:00.000Z");

export const defaultPolicy: Policy = {
  id: "POL-DEFAULT",
  maxDurationHours: 4,
  minNoticeMinutes: 30,
  cancellationWindowMinutes: 15,
  checkInOpenMinutesBeforeStart: 15,
  checkInGraceMinutes: 10,
};

export const users: User[] = [
  {
    id: "U-123",
    fullName: "Marta Soler",
    email: "marta.soler@roombook.local",
    role: "EMPLOYEE",
    permissions: ["book:rooms"],
    department: "Product",
    bookingScore: 94,
    status: "ACTIVE",
  },
  {
    id: "U-222",
    fullName: "Arnau Costa",
    email: "arnau.costa@roombook.local",
    role: "EMPLOYEE",
    permissions: ["book:rooms"],
    department: "Engineering",
    bookingScore: 88,
    status: "ACTIVE",
  },
  {
    id: "U-333",
    fullName: "Laia Vidal",
    email: "laia.vidal@roombook.local",
    role: "ADMIN",
    permissions: ["book:rooms", "manage:rooms", "manage:policies"],
    department: "Operations",
    bookingScore: 97,
    status: "ACTIVE",
  },
];

export const rooms: Room[] = [
  {
    id: "R-101",
    name: "Atlas Focus Room",
    location: "Barcelona HQ",
    floor: "Floor 1",
    capacity: 4,
    amenities: ["Monitor", "Whiteboard", "Video"],
    active: true,
    requiresApproval: false,
    operatingHours: { startHour: 8, endHour: 19 },
  },
  {
    id: "R-204",
    name: "Forum Workshop Space",
    location: "Barcelona HQ",
    floor: "Floor 2",
    capacity: 12,
    amenities: ["Video", "Projector", "Hybrid Kit"],
    active: true,
    requiresApproval: false,
    operatingHours: { startHour: 8, endHour: 19 },
  },
  {
    id: "R-305",
    name: "Skyline Studio",
    location: "Madrid Hub",
    floor: "Floor 3",
    capacity: 20,
    amenities: ["Stage", "Streaming", "Recording"],
    active: true,
    requiresApproval: true,
    operatingHours: { startHour: 9, endHour: 18 },
  },
  {
    id: "R-110",
    name: "Quiet Pod",
    location: "Barcelona HQ",
    floor: "Floor 1",
    capacity: 2,
    amenities: ["Monitor"],
    active: true,
    requiresApproval: false,
    operatingHours: { startHour: 8, endHour: 19 },
  },
];

export const bookings: Booking[] = [
  {
    id: "B-1001",
    roomId: "R-204",
    requesterId: "U-123",
    participantIds: ["U-123", "U-222", "U-333"],
    participantCount: 3,
    startTime: "2026-01-10T09:00:00.000Z",
    endTime: "2026-01-10T10:30:00.000Z",
    purpose: "Quarter planning workshop",
    status: "CONFIRMED",
    sourceChannel: "WEB",
    createdAt: "2026-01-09T10:00:00.000Z",
    updatedAt: "2026-01-09T10:00:00.000Z",
    noShowFlag: false,
  },
  {
    id: "B-1002",
    roomId: "R-101",
    requesterId: "U-222",
    participantIds: ["U-222"],
    participantCount: 1,
    startTime: "2026-01-10T12:00:00.000Z",
    endTime: "2026-01-10T13:00:00.000Z",
    purpose: "Candidate interview",
    status: "IN_PROGRESS",
    sourceChannel: "MOBILE",
    createdAt: "2026-01-09T16:00:00.000Z",
    updatedAt: "2026-01-10T11:58:00.000Z",
    checkedInAt: "2026-01-10T11:55:00.000Z",
    noShowFlag: false,
  },
  {
    id: "B-1003",
    roomId: "R-110",
    requesterId: "U-123",
    participantIds: ["U-123", "U-222", "U-333"],
    participantCount: 3,
    startTime: "2026-01-10T16:00:00.000Z",
    endTime: "2026-01-10T17:00:00.000Z",
    purpose: "Retro",
    status: "REJECTED",
    sourceChannel: "WEB",
    createdAt: "2026-01-10T07:20:00.000Z",
    updatedAt: "2026-01-10T07:20:30.000Z",
    rejectionReason: "CAPACITY_EXCEEDED",
    noShowFlag: false,
  },
  {
    id: "B-1004",
    roomId: "R-101",
    requesterId: "U-123",
    participantIds: ["U-123", "U-222"],
    participantCount: 2,
    startTime: "2026-01-10T14:00:00.000Z",
    endTime: "2026-01-10T15:00:00.000Z",
    purpose: "Design review",
    status: "NO_SHOW",
    sourceChannel: "WEB",
    createdAt: "2026-01-09T18:00:00.000Z",
    updatedAt: "2026-01-10T14:11:00.000Z",
    noShowFlag: true,
  },
  {
    id: "B-1005",
    roomId: "R-305",
    requesterId: "U-333",
    participantIds: ["U-333", "U-123", "U-222"],
    participantCount: 3,
    startTime: "2026-01-10T17:00:00.000Z",
    endTime: "2026-01-10T18:00:00.000Z",
    purpose: "Launch recording",
    status: "CANCELLED",
    sourceChannel: "WEB",
    createdAt: "2026-01-09T12:30:00.000Z",
    updatedAt: "2026-01-10T10:30:00.000Z",
    cancelledAt: "2026-01-10T10:30:00.000Z",
    noShowFlag: false,
  },
  {
    id: "B-1006",
    roomId: "R-204",
    requesterId: "U-123",
    participantIds: ["U-123", "U-333"],
    participantCount: 2,
    startTime: "2026-01-09T14:00:00.000Z",
    endTime: "2026-01-09T15:00:00.000Z",
    purpose: "Sprint demo",
    status: "COMPLETED",
    sourceChannel: "WEB",
    createdAt: "2026-01-08T12:00:00.000Z",
    updatedAt: "2026-01-09T15:00:00.000Z",
    checkedInAt: "2026-01-09T13:56:00.000Z",
    completedAt: "2026-01-09T15:00:00.000Z",
    noShowFlag: false,
  },
];

export const statusTone: Record<BookingStatus, string> = {
  REQUESTED: "pending",
  CONFIRMED: "success",
  REJECTED: "danger",
  IN_PROGRESS: "active",
  CANCELLED: "muted",
  NO_SHOW: "warning",
  COMPLETED: "neutral",
};

export function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function listRooms(filters: Partial<BookingSearchFilters>): Room[] {
  return rooms.filter((room) => {
    if (!room.active) {
      return false;
    }

    if (filters.capacity && room.capacity < filters.capacity) {
      return false;
    }

    if (filters.location && filters.location !== "all" && room.location !== filters.location) {
      return false;
    }

    if (filters.amenity && filters.amenity !== "all" && !room.amenities.includes(filters.amenity)) {
      return false;
    }

    if (filters.start && filters.end && !isRoomAvailable(room.id, filters.start, filters.end)) {
      return false;
    }

    return true;
  });
}

export function getRoom(roomId: string): Room | undefined {
  return rooms.find((room) => room.id === roomId);
}

export function getBooking(bookingId: string): Booking | undefined {
  return bookings.find((booking) => booking.id === bookingId);
}

export function listBookingsForUser(userId: string): Booking[] {
  return bookings.filter((booking) => booking.requesterId === userId);
}

export function isRoomAvailable(roomId: string, startTime: string, endTime: string): boolean {
  return !bookings.some((booking) => {
    if (booking.roomId !== roomId) {
      return false;
    }

    if (["REJECTED", "CANCELLED", "NO_SHOW", "COMPLETED"].includes(booking.status)) {
      return false;
    }

    return overlaps(booking.startTime, booking.endTime, startTime, endTime);
  });
}

export function validateBookingRequest(input: {
  roomId: string;
  requesterId: string;
  participantCount: number;
  startTime: string;
  endTime: string;
}): RuleErrorCode | undefined {
  const room = getRoom(input.roomId);
  const requester = users.find((user) => user.id === input.requesterId);

  if (!room || !requester) {
    return "BOOKING_NOT_FOUND";
  }

  const start = new Date(input.startTime);
  const end = new Date(input.endTime);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return "MISSING_OR_INVALID_DATETIME";
  }

  if (end <= start) {
    return "INVALID_TIME_RANGE";
  }

  if (start <= NOW) {
    return "PAST_SLOT";
  }

  const durationHours = (end.getTime() - start.getTime()) / 1000 / 60 / 60;
  if (durationHours > defaultPolicy.maxDurationHours) {
    return "OUTSIDE_ALLOWED_SCHEDULE";
  }

  const startHour = start.getUTCHours();
  const endHour = end.getUTCHours();
  if (
    startHour < room.operatingHours.startHour ||
    endHour > room.operatingHours.endHour
  ) {
    return "OUTSIDE_ALLOWED_SCHEDULE";
  }

  if (input.participantCount < 1) {
    return "MISSING_PARTICIPANT_COUNT";
  }

  if (input.participantCount > room.capacity) {
    return "CAPACITY_EXCEEDED";
  }

  if (!requester.permissions.includes("book:rooms")) {
    return "INSUFFICIENT_PERMISSIONS";
  }

  if (!isRoomAvailable(input.roomId, input.startTime, input.endTime)) {
    return "OVERLAP_DETECTED";
  }

  return undefined;
}

export function simulateBookingDecision(input: {
  roomId: string;
  requesterId: string;
  participantCount: number;
  participantIds: string[];
  startTime: string;
  endTime: string;
  purpose: string;
}): BookingDecision {
  const errorCode = validateBookingRequest(input);
  const nowIso = NOW.toISOString();
  const baseBooking: Booking = {
    id: "B-POC-NEW",
    roomId: input.roomId,
    requesterId: input.requesterId,
    participantIds: input.participantIds,
    participantCount: input.participantCount,
    startTime: input.startTime,
    endTime: input.endTime,
    purpose: input.purpose,
    status: errorCode ? "REJECTED" : "CONFIRMED",
    sourceChannel: "WEB",
    createdAt: nowIso,
    updatedAt: nowIso,
    rejectionReason: errorCode,
    noShowFlag: false,
  };

  return {
    booking: baseBooking,
    auditEvents: [
      {
        id: "AE-POC-1",
        bookingId: baseBooking.id,
        actorId: input.requesterId,
        eventType: "user.book",
        newState: "REQUESTED",
        timestamp: nowIso,
      },
      {
        id: "AE-POC-2",
        bookingId: baseBooking.id,
        actorId: "system",
        eventType: "system.evaluate",
        oldState: "REQUESTED",
        newState: baseBooking.status,
        timestamp: nowIso,
        metadata: errorCode ? { errorCode } : undefined,
      },
    ],
    notifications: errorCode
      ? ["Requester informed about the rejection and next best alternatives."]
      : ["Participants notified and check-in window scheduled."],
    errorCode,
  };
}

export function canCheckIn(booking: Booking): RuleErrorCode | undefined {
  if (booking.status !== "CONFIRMED") {
    return "BOOKING_ALREADY_TERMINAL";
  }

  const start = new Date(booking.startTime).getTime();
  const open = start - defaultPolicy.checkInOpenMinutesBeforeStart * 60 * 1000;
  const close = start + defaultPolicy.checkInGraceMinutes * 60 * 1000;
  const now = NOW.getTime();

  if (now < open) {
    return "CHECK_IN_WINDOW_NOT_OPEN";
  }

  if (now > close) {
    return "CHECK_IN_WINDOW_EXPIRED";
  }

  return undefined;
}

export function simulateCheckIn(bookingId: string): BookingDecision {
  const booking = getBooking(bookingId);
  const nowIso = NOW.toISOString();

  if (!booking) {
    return {
      booking: notFoundBooking(nowIso),
      auditEvents: [],
      notifications: [],
      errorCode: "BOOKING_NOT_FOUND",
    };
  }

  const errorCode = canCheckIn(booking);
  const nextBooking: Booking = {
    ...booking,
    status: errorCode ? booking.status : "IN_PROGRESS",
    checkedInAt: errorCode ? booking.checkedInAt : nowIso,
    updatedAt: nowIso,
  };

  return {
    booking: nextBooking,
    auditEvents: errorCode
      ? []
      : [
          {
            id: "AE-CHECKIN-1",
            bookingId: booking.id,
            actorId: booking.requesterId,
            eventType: "user.check_in",
            oldState: "CONFIRMED",
            newState: "IN_PROGRESS",
            timestamp: nowIso,
          },
        ],
    notifications: errorCode ? [] : ["Occupancy marked active for the selected room."],
    errorCode,
  };
}

export function simulateCancellation(bookingId: string): BookingDecision {
  const booking = getBooking(bookingId);
  const nowIso = NOW.toISOString();

  if (!booking) {
    return {
      booking: notFoundBooking(nowIso),
      auditEvents: [],
      notifications: [],
      errorCode: "BOOKING_NOT_FOUND",
    };
  }

  if (["REJECTED", "CANCELLED", "NO_SHOW", "COMPLETED"].includes(booking.status)) {
    return {
      booking,
      auditEvents: [],
      notifications: [],
      errorCode: "BOOKING_ALREADY_TERMINAL",
    };
  }

  const nextBooking: Booking = {
    ...booking,
    status: "CANCELLED",
    cancelledAt: nowIso,
    updatedAt: nowIso,
  };

  return {
    booking: nextBooking,
    auditEvents: [
      {
        id: "AE-CANCEL-1",
        bookingId: booking.id,
        actorId: booking.requesterId,
        eventType: "user.cancel",
        oldState: booking.status,
        newState: "CANCELLED",
        timestamp: nowIso,
      },
    ],
    notifications: ["Room released immediately and stakeholders notified."],
  };
}

export function metrics() {
  const total = bookings.length;
  const count = (status: BookingStatus) => bookings.filter((booking) => booking.status === status).length;
  const confirmed = count("CONFIRMED");
  const rejected = count("REJECTED");
  const cancelled = count("CANCELLED");
  const noShow = count("NO_SHOW");
  const inProgress = count("IN_PROGRESS");
  const completed = count("COMPLETED");

  return [
    { label: "Total requests", value: String(total) },
    { label: "Confirmation rate", value: `${Math.round((confirmed / total) * 100)}%` },
    { label: "Rejection rate", value: `${Math.round((rejected / total) * 100)}%` },
    { label: "Cancellation rate", value: `${Math.round((cancelled / total) * 100)}%` },
    { label: "No-show rate", value: `${Math.round((noShow / total) * 100)}%` },
    { label: "Rooms in use now", value: String(inProgress) },
    { label: "Completed bookings", value: String(completed) },
  ];
}

export function roomUtilization(roomId: string): number {
  const roomBookings = bookings.filter((booking) => booking.roomId === roomId);
  const activeBookings = roomBookings.filter((booking) =>
    ["CONFIRMED", "IN_PROGRESS", "COMPLETED"].includes(booking.status),
  );

  return Math.round((activeBookings.length / Math.max(roomBookings.length, 1)) * 100);
}

function overlaps(startA: string, endA: string, startB: string, endB: string): boolean {
  return new Date(startA) < new Date(endB) && new Date(startB) < new Date(endA);
}

function notFoundBooking(nowIso: string): Booking {
  return {
    id: "NOT_FOUND",
    roomId: "UNKNOWN",
    requesterId: "UNKNOWN",
    participantIds: [],
    participantCount: 0,
    startTime: nowIso,
    endTime: nowIso,
    purpose: "Unknown",
    status: "REJECTED",
    sourceChannel: "WEB",
    createdAt: nowIso,
    updatedAt: nowIso,
    noShowFlag: false,
  };
}
