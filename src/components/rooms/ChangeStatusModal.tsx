import { useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { RED, RED_TINT_BG, STATUS_ACTIONS } from "@/constants/statusActions";
import type { Room, RoomStatus } from "@/types/rooms";
import type { AnchorRect } from "./RoomStatusPill";

/** Gap between the sheet and the screen edges. */
const SHEET_MARGIN = 12;
/** Half-width (and height) of the pointer triangle. */
const POINTER = 10;
/** Breathing room between the pill and the tip of the triangle. */
const GAP = 16;

/** Where the sheet ended up relative to the pill that opened it. */
type Placement = "below" | "above" | "clamped";

interface ChangeStatusModalProps {
  /** The room being edited, or null when the sheet is closed. */
  room: Room | null;
  /** Screen rect of the pill that opened the sheet. */
  anchor: AnchorRect | null;
  onClose: () => void;
  onSelectStatus: (status: RoomStatus) => void;
  onToggleFlag: () => void;
}

/** Popover opened by a room card's status pill, pointing back at that pill. */
export default function ChangeStatusModal({
  room,
  anchor,
  onClose,
  onSelectStatus,
  onToggleFlag,
}: ChangeStatusModalProps) {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [sheetHeight, setSheetHeight] = useState(0);

  const sheetWidth = screenWidth - SHEET_MARGIN * 2;
  /** Distance from the pill edge to the sheet edge, leaving room for the triangle. */
  const offset = GAP + POINTER;

  const topLimit = insets.top + SHEET_MARGIN;
  const bottomLimit = screenHeight - insets.bottom - SHEET_MARGIN;

  const belowTop = anchor ? anchor.y + anchor.height + offset : 0;
  const aboveTop = anchor ? anchor.y - offset - sheetHeight : 0;

  // Prefer opening below the pill; flip above when it would run off the
  // bottom (and so cover its own card), and only clamp if neither fits.
  const measured = sheetHeight > 0;
  const fitsBelow = !measured || belowTop + sheetHeight <= bottomLimit;
  const fitsAbove = measured && aboveTop >= topLimit;

  const placement: Placement = fitsBelow ? "below" : fitsAbove ? "above" : "clamped";

  const top =
    placement === "below"
      ? belowTop
      : placement === "above"
        ? aboveTop
        : Math.max(topLimit, bottomLimit - sheetHeight);

  // Centre the triangle on the pill, keeping it inside the sheet's corners.
  const pillCentreX = anchor ? anchor.x + anchor.width / 2 : 0;
  const pointerLeft = Math.min(
    Math.max(pillCentreX - SHEET_MARGIN - POINTER, 20),
    sheetWidth - 20 - POINTER * 2,
  );

  return (
    <Modal
      visible={room !== null && anchor !== null}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* Backdrop — tapping outside the sheet closes it */}
      <Pressable
        className="flex-1"
        style={{ backgroundColor: "rgba(0,0,0,0.25)" }}
        onPress={onClose}
      >
        {/* Sheet — swallow presses so they don't reach the backdrop */}
        <Pressable
          className="absolute bg-white rounded-3xl px-6 pt-6 pb-8"
          style={{ top, left: SHEET_MARGIN, width: sheetWidth }}
          onPress={() => {}}
          onLayout={(event) => setSheetHeight(event.nativeEvent.layout.height)}
        >
          {placement === "below" && (
            <View style={[styles.pointerUp, { left: pointerLeft }]} />
          )}
          {placement === "above" && (
            <View style={[styles.pointerDown, { left: pointerLeft }]} />
          )}

          <Text className="text-[22px] font-bold text-heading mb-6">
            Change Status
          </Text>

          <View className="flex-row flex-wrap">
            {STATUS_ACTIONS.map((action) => (
              <Pressable
                key={action.key}
                className="w-1/4 items-center mb-5 px-1"
                onPress={() => action.status && onSelectStatus(action.status)}
                accessibilityRole="button"
                accessibilityLabel={action.label}
              >
                <View
                  className="w-14 h-14 rounded-full items-center justify-center"
                  style={{ backgroundColor: action.bg }}
                >
                  <MaterialCommunityIcons
                    name={action.icon}
                    size={28}
                    color={action.color}
                  />
                </View>
                <Text className="text-[13px] text-ink text-center mt-2">
                  {action.label}
                </Text>
              </Pressable>
            ))}
          </View>

          <View className="h-px bg-divider my-4" />

          {/* Flag room */}
          <View className="flex-row items-center">
            <View
              className="w-14 h-14 rounded-full items-center justify-center"
              style={{ backgroundColor: RED_TINT_BG }}
            >
              <MaterialCommunityIcons name="flag-outline" size={28} color={RED} />
            </View>
            <Text
              className="flex-1 ml-3 text-[15px] font-bold"
              style={{ color: RED }}
            >
              Flag Room
            </Text>
            <Switch
              value={room?.flagged ?? false}
              onValueChange={onToggleFlag}
              trackColor={{ false: "#E9EAEE", true: RED_TINT_BG }}
              thumbColor={RED}
              ios_backgroundColor="#E9EAEE"
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

/* CSS-style triangles need border tricks, so they stay in StyleSheet. */
const styles = StyleSheet.create({
  pointerUp: {
    position: "absolute",
    top: -POINTER,
    width: 0,
    height: 0,
    borderLeftWidth: POINTER,
    borderRightWidth: POINTER,
    borderBottomWidth: POINTER,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#FFFFFF",
  },
  pointerDown: {
    position: "absolute",
    bottom: -POINTER,
    width: 0,
    height: 0,
    borderLeftWidth: POINTER,
    borderRightWidth: POINTER,
    borderTopWidth: POINTER,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: "#FFFFFF",
  },
});
