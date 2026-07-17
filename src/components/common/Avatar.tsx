import { Image, Text, View } from "react-native";

interface AvatarProps {
  image?: string;
  size?: number;
  /** Falls back to the first initial when there is no image. */
  name?: string;
}

export default function Avatar({ image, size = 44, name }: AvatarProps) {
  const initial = name?.trim()?.[0]?.toUpperCase();

  return (
    <View
      className="items-center justify-center overflow-hidden bg-[#5BB8E8]"
      style={{ width: size, height: size, borderRadius: size / 2 }}
    >
      {image ? (
        <Image source={{ uri: image }} style={{ width: size, height: size }} />
      ) : (
        initial && (
          <Text
            className="font-bold text-white"
            style={{ fontSize: size * 0.42 }}
          >
            {initial}
          </Text>
        )
      )}
    </View>
  );
}
