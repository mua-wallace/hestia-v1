import { useState, type ReactNode } from "react";
import { View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppHeader from "./AppHeader";
import TitleHeader from "./TitleHeader";
import SearchBar from "./SearchBar";
import FloorsFilterModal from "./FloorsFilterModal";
import GuestImagePreview from "@/components/rooms/GuestImagePreview";
import type { Floor, User } from "@/types/dashboard";

interface AppScreenProps {
  children: ReactNode;
  /** User header (avatar + name + shift). Ignored when `title` is set. */
  user?: User;
  /** Title header (back + title + shift) instead of the user header. */
  title?: string;
  onBack?: () => void;
  /** Pass floors to enable the filter icon + Floors Filter modal. */
  floors?: Floor[];
  showSearch?: boolean;
  searchPlaceholder?: string;
  onSearchChange?: (text: string) => void;
  onApplyFilters?: (selectedFloorIds: string[]) => void;
  /** Page background: "muted" (Home) or "white" (Rooms). */
  bodyTone?: "muted" | "white";
  /** Set false when the screen renders its own list (e.g. a FlatList). */
  scrollable?: boolean;
}

/**
 * Shared screen chrome: header + search + floors filter.
 * Screens only provide their content as children.
 */
export default function AppScreen({
  children,
  user,
  title,
  onBack,
  floors,
  showSearch = true,
  searchPlaceholder,
  onSearchChange,
  onApplyFilters,
  bodyTone = "muted",
  scrollable = true,
}: AppScreenProps) {
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedFloors, setSelectedFloors] = useState<string[]>([]);
  // Where the header ends — the filter modal blurs only below this line.
  const [headerBottom, setHeaderBottom] = useState(0);

  const hasFilter = !!floors?.length;
  const onWhite = bodyTone === "white";

  const handleSearch = (text: string) => {
    setSearch(text);
    onSearchChange?.(text);
  };

  const body = (
    <>
      {showSearch && (
        <View className="mb-4">
          <SearchBar
            value={search}
            onChange={handleSearch}
            placeholder={searchPlaceholder}
            tone={onWhite ? "muted" : "white"}
            iconSide={onWhite ? "right" : "left"}
            onFilterPress={hasFilter ? () => setFilterOpen(true) : undefined}
          />
        </View>
      )}
      {children}
    </>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#E8EBF0" }} edges={["top"]}>
      {/* Header sits on the support-colored band */}
      <View
        onLayout={(e) =>
          setHeaderBottom(e.nativeEvent.layout.y + e.nativeEvent.layout.height)
        }
      >
        {title ? (
          <TitleHeader title={title} onBack={onBack} />
        ) : (
          user && <AppHeader user={user} />
        )}
      </View>

      {/* Body */}
      <View className={`flex-1 ${onWhite ? "bg-white" : "bg-background"}`}>
        {scrollable ? (
          <ScrollView
            contentContainerClassName="px-4 pt-4 pb-6"
            showsVerticalScrollIndicator={false}
          >
            {body}
          </ScrollView>
        ) : (
          <View className="flex-1 px-4 pt-4">{body}</View>
        )}
      </View>

      {hasFilter && (
        <FloorsFilterModal
          visible={filterOpen}
          floors={floors}
          selected={selectedFloors}
          onChange={setSelectedFloors}
          onClose={() => setFilterOpen(false)}
          onApply={() => {
            setFilterOpen(false);
            onApplyFilters?.(selectedFloors);
          }}
          topOffset={headerBottom}
        />
      )}

      {/* Guest photo preview blurs everything below the header */}
      <GuestImagePreview topOffset={headerBottom} />
    </SafeAreaView>
  );
}
