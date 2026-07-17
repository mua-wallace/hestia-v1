export type RoomStatus = "dirty" | "in_progress" | "cleaned" | "inspected";

/** What kind of service the room needs today. */
export type RoomFlow =
  | "arrival"
  | "departure"
  | "arrival_departure"
  | "stayover"
  | "turndown";

/** Which badge sits on the guest's avatar. */
export type GuestDirection = "arrival" | "departure" | "stayover" | "turndown";

export interface Housekeeper {
  id: string;
  name: string;
  avatar?: string;
  /** e.g. "Started: 40 mins" or "Finished: 60 mins" */
  progress: string;
  /** Green when on time, red when over the expected duration. */
  progressTone?: "default" | "success" | "danger";
  /** e.g. "Paused at 18:00" */
  note?: string;
}

export interface Guest {
  id: string;
  name: string;
  /** Small number shown next to the guest name, e.g. "11". */
  code: string;
  /** e.g. "07/10-15/10" */
  dates: string;
  /** e.g. "2/2" */
  occupancy: string;
  /** e.g. "ETA: 17:00" or "EDT: 12:00" */
  time: string;
  direction: GuestDirection;
  avatar?: string;
}

export interface Room {
  id: string;
  /** e.g. "201" */
  number: string;
  /** e.g. "ST2K - 1.4" */
  type: string;
  flow: RoomFlow;
  flagged?: boolean;
  status: RoomStatus;
  housekeeper: Housekeeper;
  guests: Guest[];
  /** Number on the pink chip in the actions bar. Omit to hide the bar. */
  actionsCount?: number;
}
