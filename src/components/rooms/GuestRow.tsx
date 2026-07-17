import { useRef, type ComponentRef } from "react";
import { View, Text, Pressable } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Avatar from "@/components/common/Avatar";
import { GUEST_DIRECTION } from "@/constants/guestDirection";
import { useGuestPreviewStore } from "@/store/useGuestPreviewStore";
import type { Guest } from "@/types/rooms";

interface GuestRowProps {
  guest: Guest;
}

export default function GuestRow({ guest }: GuestRowProps) {
  const badge = GUEST_DIRECTION[guest.direction];
  const openPreview = useGuestPreviewStore((state) => state.open);
  const avatarRef = useRef<ComponentRef<typeof Pressable>>(null);

  /** Measure the avatar so the preview can open beside it. */
  const handlePress = () => {
    if (!guest.avatar) return;
    const image = guest.avatar;
    avatarRef.current?.measureInWindow((x, y, width, height) =>
      openPreview(image, { x, y, width, height }, guest.name),
    );
  };

  return (
    <View className="flex-row items-center gap-3 py-2">
      {/* Tap the avatar to preview the guest photo (only when there is one) */}
      <Pressable
        ref={avatarRef}
        className="relative"
        disabled={!guest.avatar}
        onPress={handlePress}
      >
        <Avatar image={guest.avatar} name={guest.name} size={46} />
        <View
          className="absolute -bottom-1 -left-1 w-5.5 h-5.5 rounded-full items-center justify-center border-2 border-white"
          style={{ backgroundColor: badge.color }}
        >
          <MaterialCommunityIcons name={badge.icon} size={12} color="#FFFFFF" />
        </View>
      </Pressable>

      <View className="flex-1">
        <View className="flex-row items-baseline gap-1.5">
          <Text
            className="text-[13px] font-bold text-ink shrink"
            numberOfLines={1}
          >
            {guest.name}
          </Text>
          {!!guest.code && (
            <Text className="text-[10px] text-label">{guest.code}</Text>
          )}
        </View>

        <View className="flex-row items-center gap-2 mt-0.5">
          <Text className="text-[12px] text-ink shrink" numberOfLines={1}>
            {guest.dates}
          </Text>
          <View className="flex-row items-center gap-1">
            <MaterialCommunityIcons
              name="account-multiple"
              size={13}
              color="#6B7280"
            />
            <Text className="text-[12px] text-ink">{guest.occupancy}</Text>
          </View>
        </View>

        {!!guest.time && (
          <Text className="text-[12px] text-ink mt-0.5" numberOfLines={1}>
            {guest.time}
          </Text>
        )}
      </View>
    </View>
  );
}
