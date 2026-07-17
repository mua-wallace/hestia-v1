import { View, Text } from "react-native";

interface UserInfoProps {
  name: string;
  role: string;
}

export default function UserInfo({ name, role }: UserInfoProps) {
  return (
    <View className="flex-1">
      <Text className="text-[17px] font-bold text-ink">{name}</Text>
      <Text className="text-[13px] text-label mt-0.5">{role}</Text>
    </View>
  );
}
