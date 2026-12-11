export type Location = {
  id: number;
  location: string;
  longitude: number;
  latitude: number;
  open_from: string;
  open_to: string;
  then_open_from: string;
  then_open_to: string;
  filter: string;
  url: string;
};

export type EditableLocation = {
  id: number;
  location: string;
  longitude: number | string;
  latitude: number | string;
  open_from: string;
  open_to: string;
  then_open_from: string;
  then_open_to: string;
  filter?: string;
  url?: string;
  isNew?: boolean;
};

export type SortedLocation = Location & { distance: string };

export type UserLocation = {
  latitude: number;
  longitude: number;
};
