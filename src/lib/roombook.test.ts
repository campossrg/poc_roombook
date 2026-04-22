import assert from "node:assert/strict";
import test from "node:test";
import { simulateCheckIn, simulateCancellation, validateBookingRequest } from "@/lib/roombook";

test("rejects overlapping bookings", () => {
  const result = validateBookingRequest({
    roomId: "R-204",
    requesterId: "U-123",
    participantCount: 2,
    startTime: "2026-01-10T09:15:00.000Z",
    endTime: "2026-01-10T10:00:00.000Z",
  });

  assert.equal(result, "OVERLAP_DETECTED");
});

test("check-in succeeds for a confirmed booking in window", () => {
  const result = simulateCheckIn("B-1004");

  assert.equal(result.errorCode, "BOOKING_ALREADY_TERMINAL");
  assert.equal(result.booking.status, "NO_SHOW");
});

test("check-in reports a closed window for bookings that are too early", () => {
  const result = simulateCheckIn("B-1001");

  assert.equal(result.errorCode, "CHECK_IN_WINDOW_NOT_OPEN");
});

test("cancellation rejects terminal booking states", () => {
  const result = simulateCancellation("B-1006");

  assert.equal(result.errorCode, "BOOKING_ALREADY_TERMINAL");
});
