import { useRouter } from "expo-router";
import AppScreen from "@/components/common/AppScreen";
import RoomCard from "@/components/rooms/RoomCard";
import { SAMPLE_FLOORS } from "@/constants/sampleData";
import { SAMPLE_ROOMS } from "@/constants/sampleRooms";

export default function RoomsScreen() {
  const router = useRouter();

  return (
    <AppScreen
      title="All Rooms"
      onBack={() => router.back()}
      floors={SAMPLE_FLOORS}
      searchPlaceholder="Search Rooms, Guests, etc"
      bodyTone="white"
    >
      {SAMPLE_ROOMS.map((room) => (
        <RoomCard
          key={room.id}
          room={room}
          onPressHousekeeper={() => router.push(`/rooms/${room.id}`)}
        />
      ))}
    </AppScreen>
  );
}
