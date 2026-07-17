import { Modal, Pressable, StyleSheet, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { BlurView } from "expo-blur";
import { useGuestPreviewStore } from "@/store/useGuestPreviewStore";

interface GuestImagePreviewProps {
  /** Y position where the blur starts, so the header above it stays sharp. */
  topOffset: number;
}

/** Gap between the avatar and the enlarged photo, and the screen edges. */
const GAP = 12;

/**
 * Guest photo preview that opens to the right of the tapped avatar. Blurs
 * everything below the header (mirroring FloorsFilterModal); tap to dismiss.
 */
export default function GuestImagePreview({ topOffset }: GuestImagePreviewProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const image = useGuestPreviewStore((state) => state.image);
  const anchor = useGuestPreviewStore((state) => state.anchor);
  const close = useGuestPreviewStore((state) => state.close);

  // Fill the space to the right of the avatar, capped for very wide screens.
  const rightOf = anchor ? anchor.x + anchor.width + GAP : 0;
  const size = anchor
    ? Math.min(width - rightOf - GAP, width * 0.62, 300)
    : 0;

  // Centre the photo on the avatar vertically, kept inside the blurred region.
  const anchorCentreY = anchor ? anchor.y + anchor.height / 2 : 0;
  const minTop = topOffset + GAP;
  const maxTop = height - insets.bottom - GAP - size;
  const top = Math.min(Math.max(anchorCentreY - size / 2, minTop), maxTop);

  return (
    <Modal
      visible={image !== null && anchor !== null}
      transparent
      animationType="fade"
      onRequestClose={close}
    >
      {/* Region below the header stays; the header above it renders sharp */}
      <Pressable style={[styles.region, { top: topOffset }]} onPress={close}>
        <BlurView
          intensity={18}
          tint="light"
          blurMethod="dimezisBlurView"
          style={StyleSheet.absoluteFill}
        />

        {image && anchor && (
          <Image
            source={{ uri: image }}
            style={{
              position: "absolute",
              left: rightOf,
              // `top` is a window coordinate; the region starts at topOffset.
              top: top - topOffset,
              width: size,
              height: size,
              borderRadius: 16,
            }}
            contentFit="cover"
            transition={150}
          />
        )}
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  /** Covers only the area below the header. */
  region: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(31, 41, 55, 0.08)",
  },
});
