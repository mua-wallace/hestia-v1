import { ROOM_STATUS } from "@/constants/roomStatus";
import type { IconName } from "@/types/icons";
import type { RoomStatus } from "@/types/rooms";

export interface StatusAction {
  key: string;
  label: string;
  icon: IconName;
  /** Circle background colour. */
  bg: string;
  /** Glyph colour inside the circle. */
  color: string;
  /** Present when tapping the action sets the room's cleaning status. */
  status?: RoomStatus;
}

const WHITE = "#FFFFFF";
/** Muted amber used by the workflow actions in the second row. */
const AMBER_BG = "#F7EBD3";
const AMBER = "#C99A2E";
/** Soft red used by Priority and Flag Room. */
export const RED_TINT_BG = "#FDE9EC";
export const RED = "#F0453A";

/**
 * The 8 actions in the "Change Status" sheet, in design order (4 per row).
 * The three cleaning statuses reuse ROOM_STATUS so the sheet and the card's
 * status pill can never drift apart.
 */
export const STATUS_ACTIONS: StatusAction[] = [
  { key: "priority", label: "Priority", icon: "run", bg: RED_TINT_BG, color: RED },
  {
    key: "dirty",
    label: ROOM_STATUS.dirty.label,
    icon: ROOM_STATUS.dirty.icon,
    bg: ROOM_STATUS.dirty.color,
    color: WHITE,
    status: "dirty",
  },
  {
    key: "cleaned",
    label: ROOM_STATUS.cleaned.label,
    icon: ROOM_STATUS.cleaned.icon,
    bg: ROOM_STATUS.cleaned.color,
    color: WHITE,
    status: "cleaned",
  },
  {
    key: "inspected",
    label: ROOM_STATUS.inspected.label,
    icon: ROOM_STATUS.inspected.icon,
    bg: ROOM_STATUS.inspected.color,
    color: WHITE,
    status: "inspected",
  },
  {
    key: "pause",
    label: "Pause",
    icon: "pause-circle-outline",
    bg: AMBER_BG,
    color: AMBER,
  },
  {
    key: "return_later",
    label: "Return Later",
    icon: "account-clock-outline",
    bg: AMBER_BG,
    color: AMBER,
  },
  {
    key: "refuse_service",
    label: "Refuse Service",
    icon: "account-cancel-outline",
    bg: AMBER_BG,
    color: AMBER,
  },
  {
    key: "promised_time",
    label: "Promised Time",
    icon: "timer-sand",
    bg: AMBER_BG,
    color: AMBER,
  },
];
