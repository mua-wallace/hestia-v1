import { useState } from "react";
import { useRouter } from "expo-router";
import AppScreen from "@/components/common/AppScreen";
import RoomCard from "@/components/rooms/RoomCard";
import ChangeStatusModal from "@/components/rooms/ChangeStatusModal";
import type { AnchorRect } from "@/components/rooms/RoomStatusPill";
import { SAMPLE_FLOORS } from "@/constants/sampleData";
import { useRoomsStore } from "@/store/useRoomsStore";
import type { RoomStatus } from "@/types/rooms";

/** The open status sheet: which room, and where its pill sits on screen. */
interface Selection {
  roomId: string;
  anchor: AnchorRect;
}

export default function RoomsScreen() {
  const router = useRouter();
  const rooms = useRoomsStore((state) => state.rooms);
  const setStatus = useRoomsStore((state) => state.setStatus);
  const toggleFlag = useRoomsStore((state) => state.toggleFlag);

  const [selection, setSelection] = useState<Selection | null>(null);
  const selectedRoom =
    rooms.find((room) => room.id === selection?.roomId) ?? null;

  const handleSelectStatus = (status: RoomStatus) => {
    if (!selection) return;
    setStatus(selection.roomId, status);
    setSelection(null);
  };

  const handleToggleFlag = () => {
    if (!selection) return;
    toggleFlag(selection.roomId);
  };

  return (
    <AppScreen
      title="All Rooms"
      onBack={() => router.back()}
      floors={SAMPLE_FLOORS}
      searchPlaceholder="Search Rooms, Guests, etc"
      bodyTone="white"
    >
      {rooms.map((room) => (
        <RoomCard
          key={room.id}
          room={room}
          onPressHousekeeper={() => router.push(`/rooms/${room.id}`)}
          onPressStatus={(anchor) => setSelection({ roomId: room.id, anchor })}
        />
      ))}

      <ChangeStatusModal
        room={selectedRoom}
        anchor={selection?.anchor ?? null}
        onClose={() => setSelection(null)}
        onSelectStatus={handleSelectStatus}
        onToggleFlag={handleToggleFlag}
      />
    </AppScreen>
  );
}
