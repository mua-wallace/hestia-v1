import { ImageSourcePropType } from "react-native";

import chatsIcon from "@/assets/images/tabs-icons/chats-icon.png";
import homeIcon from "@/assets/images/tabs-icons/home-icon.png";
import roomsIcon from "@/assets/images/tabs-icons/rooms-icon.png";
import lostAndFoundIcon from "@/assets/images/tabs-icons/lost_and_found-icon.png";
import settingsIcon from "@/assets/images/tabs-icons/settings-icon.png";
import staffIcon from "@/assets/images/tabs-icons/staff-icon.png";
import ticketsIcon from "@/assets/images/tabs-icons/tickets-icon.png";

export const images = {
  hestiaMark: homeIcon,
};

export const tabIcons: Record<string, ImageSourcePropType> = {
  index: homeIcon,
  chats: chatsIcon,
  rooms: roomsIcon,
  lost_and_found: lostAndFoundIcon,
  settings: settingsIcon,
  staff: staffIcon,
  tickets: ticketsIcon,
};
