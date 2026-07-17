import { Modal, View, Text, TouchableOpacity, Pressable, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import Checkbox from "@/components/common/Checkbox";
import FilterIcon from "@/components/common/FilterIcon";
import type { Floor } from "@/types/dashboard";

interface FloorsFilterModalProps {
  visible: boolean;
  floors: Floor[];
  /** Ids of the currently selected floors. */
  selected: string[];
  onChange: (selected: string[]) => void;
  onClose: () => void;
  onApply: () => void;
  /** Y position where the blur starts, so the header above it stays sharp. */
  topOffset: number;
}

export default function FloorsFilterModal({
  visible,
  floors,
  selected,
  onChange,
  onClose,
  onApply,
  topOffset,
}: FloorsFilterModalProps) {
  const allSelected = selected.length === floors.length;

  // Nothing selected means "no filter", so every room is a result.
  const results = allSelected || selected.length === 0
    ? floors.reduce((sum, floor) => sum + floor.rooms, 0)
    : floors
        .filter((floor) => selected.includes(floor.id))
        .reduce((sum, floor) => sum + floor.rooms, 0);

  const toggleAll = () => onChange(allSelected ? [] : floors.map((f) => f.id));

  const toggleFloor = (id: string) =>
    onChange(
      selected.includes(id)
        ? selected.filter((floorId) => floorId !== id)
        : [...selected, id]
    );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* Everything below the header: the header stays sharp above this region */}
      <View style={[styles.region, { top: topOffset }]}>
        {/* Frosted-glass backdrop */}
        <BlurView
          intensity={40}
          tint="light"
          experimentalBlurMethod="dimezisBlurView"
          style={StyleSheet.absoluteFill}
        />

        {/* Tapping the scrim closes the modal */}
        <Pressable style={styles.scrim} onPress={onClose}>
          {/* The menu icon stays visible above the blur; tap it to close again */}
          <View className="items-end px-5 pt-3">
            <TouchableOpacity
              className="w-6 h-12 items-center justify-center"
              activeOpacity={0.6}
              onPress={onClose}
            >
              <FilterIcon />
            </TouchableOpacity>
          </View>

          <View className="flex-1 px-1">
            {/* Swallow taps on the card so they don't reach the scrim */}
            <Pressable onPress={() => {}}>
          <View className="bg-white rounded-3xl px-6 pt-6 pb-8" style={styles.card}>
            {/* Header */}
            <View className="flex-row items-center justify-between">
              <Text className="text-[22px] text-ink">Floors Filter</Text>
              <View className="rounded-full bg-[#E8EEF7] px-4 py-2">
                <Text className="text-[14px] font-medium text-heading">
                  {results} results
                </Text>
              </View>
            </View>

            {/* Full-bleed divider */}
            <View className="h-px bg-divider -mx-6 my-5" />

            <Text className="text-[16px] font-bold text-ink mb-2">
              Select Floors
            </Text>

            {/* Floor list */}
            <View>
              <FloorRow
                label="All"
                rooms={floors.reduce((sum, floor) => sum + floor.rooms, 0)}
                checked={allSelected}
                onPress={toggleAll}
              />
              {floors.map((floor) => (
                <FloorRow
                  key={floor.id}
                  label={floor.label}
                  rooms={floor.rooms}
                  checked={selected.includes(floor.id)}
                  onPress={() => toggleFloor(floor.id)}
                />
              ))}
            </View>

            {/* See Rooms */}
            <TouchableOpacity
              className="self-center mt-8 h-14 px-14 rounded-full bg-brand items-center justify-center"
              activeOpacity={0.85}
              onPress={onApply}
            >
              <Text className="text-[18px] font-semibold text-white">
                See Rooms
              </Text>
            </TouchableOpacity>
              </View>
            </Pressable>
          </View>
        </Pressable>
      </View>
    </Modal>
  );
}

interface FloorRowProps {
  label: string;
  rooms: number;
  checked: boolean;
  onPress: () => void;
}

function FloorRow({ label, rooms, checked, onPress }: FloorRowProps) {
  return (
    <TouchableOpacity
      className="flex-row items-center py-3.5"
      activeOpacity={0.7}
      onPress={onPress}
    >
      <Checkbox checked={checked} />
      <Text className="flex-1 ml-4 text-[16px] text-ink">{label}</Text>
      <Text className="text-[13px] text-placeholder">{rooms} Rooms</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  /** Covers only the area below the header, so the header stays sharp. */
  region: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  scrim: {
    flex: 1,
    paddingHorizontal: 16,
    // The BlurView behind provides the separation; this only adds a little depth.
    backgroundColor: "rgba(31, 41, 55, 0.08)",
  },
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
});
