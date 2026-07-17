import type { Floor, User } from "@/types/dashboard";

/** Placeholder content until the Supabase profile / rooms data is wired up. */

export const SAMPLE_USER: User = {
  id: "1",
  name: "Stella Kitou",
  role: "Executive Housekeeper",
  avatar: "",
};

export const SAMPLE_FLOORS: Floor[] = [
  { id: "1", label: "1st Floor", rooms: 24 },
  { id: "2", label: "2nd Floor", rooms: 24 },
  { id: "3", label: "3rd Floor", rooms: 24 },
  { id: "4", label: "4th Floor", rooms: 24 },
  { id: "5", label: "5th Floor", rooms: 24 },
];
