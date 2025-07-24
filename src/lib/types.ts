export interface Recommendation {
  name: string;
  description: string;
  rating?: number;
  location?: {
    lat: number;
    lng: number;
  };
}

export interface ItineraryDay {
  day: number;
  date: string;
  weather: string;
  title: string;
  activities: Recommendation[];
  food: Recommendation[];
  transport: string[];
}
