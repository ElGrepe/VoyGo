export interface ItineraryDay {
  day: number;
  date: string;
  weather: string;
  title: string;
  activities: string[];
  food: string[];
  transport: string[];
  imageUrl?: string;
}
