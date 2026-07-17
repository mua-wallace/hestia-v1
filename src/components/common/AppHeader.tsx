import { View } from "react-native";
import Avatar from "./Avatar";
import UserInfo from "./UserInfo";
import ShiftToggle from "./ShiftToggle";
import { useShiftStore } from "@/store/useShiftStore";
import type { User } from "@/types/dashboard";

interface AppHeaderProps {
  user: User;
}

/** User identity + shift toggle. Shared by every screen that shows the app chrome. */
export default function AppHeader({ user }: AppHeaderProps) {
  const shift = useShiftStore((state) => state.shift);
  const setShift = useShiftStore((state) => state.setShift);

  return (
    <View className="flex-row items-center gap-3 px-5 pt-2 pb-4">
      <Avatar image={user.avatar} size={48} />
      <UserInfo name={user.name} role={user.role} />
      <ShiftToggle value={shift} onChange={setShift} />
    </View>
  );
}
