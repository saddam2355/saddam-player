export type TabId = "home" | "channels" | "sports" | "favorites" | "profile";

export type PlayingItem = {
  title: string;
  image: string;
  subtitle: string;
  live?: boolean;
};

export type Subscription = {
  id: string;
  type: "xtream" | "m3u";
  label: string;
  host: string;
  username?: string;
};
