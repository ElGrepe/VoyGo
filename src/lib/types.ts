export interface Place {
  name: string;
  description: string;
  rating?: number;
  address?: string;
  coords?: {
    lat: number;
    lng: number;
  };
}

export interface ItineraryDay {
  day: number;
  date: string;
  weather: string;
  title: string;
  activities: Place[];
  food: Place[];
  transport: string[];
}
