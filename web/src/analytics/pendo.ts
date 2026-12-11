import type { NewTrip } from "../api/trips";

// Pendo Track Events. The Pendo agent adds the visitor and account to every event,
// so properties never include them. Tracking never breaks the app: if the agent
// isn't loaded, or it throws, the event is skipped.

type TrackProperties = Record<string, string | number | boolean>;

declare global {
  interface Window {
    pendo?: {
      track: (eventName: string, properties?: TrackProperties) => void;
    };
  }
}

export function trackEvent(eventName: string, properties: TrackProperties = {}): void {
  try {
    window.pendo?.track(eventName, properties);
  } catch {
    // Tracking must not interrupt the user's action.
  }
}

/** The trip's length in days, counting the start and end days. */
export function tripLengthDays(trip: NewTrip): number {
  const days = Math.round((Date.parse(trip.endDate) - Date.parse(trip.startDate)) / 86_400_000) + 1;
  return Number.isFinite(days) ? days : 0;
}
