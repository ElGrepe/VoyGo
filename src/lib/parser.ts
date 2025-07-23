export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
  food: string[];
  transport: string[];
}

export interface ParsedItinerary {
  days: ItineraryDay[];
}

export function parseItinerary(text: string): ParsedItinerary {
  if (!text) return { days: [] };

  const days: ItineraryDay[] = [];
  const daySections = text.split(/\*\*\s*Day\s*\d+:/).slice(1);

  daySections.forEach((section, index) => {
    const dayNumber = index + 1;
    const lines = section.trim().split('\n');
    const title = lines.shift()?.replace(/\*\*/g, '').trim() || `Day ${dayNumber}`;

    const dayData: ItineraryDay = {
      day: dayNumber,
      title: title,
      activities: [],
      food: [],
      transport: [],
    };

    let currentSection: 'activities' | 'food' | 'transport' | null = null;

    lines.forEach(line => {
      const trimmedLine = line.trim();
      if (!trimmedLine) return;

      if (trimmedLine.toLowerCase().includes('activit')) {
        currentSection = 'activities';
        return;
      }
      if (trimmedLine.toLowerCase().includes('food') || trimmedLine.toLowerCase().includes('restaurant')) {
        currentSection = 'food';
        return;
      }
      if (trimmedLine.toLowerCase().includes('transport')) {
        currentSection = 'transport';
        return;
      }

      if (currentSection && (trimmedLine.startsWith('-') || trimmedLine.startsWith('*'))) {
        const content = trimmedLine.substring(1).trim();
        if (content) {
            dayData[currentSection].push(content);
        }
      }
    });

    if (dayData.activities.length > 0 || dayData.food.length > 0 || dayData.transport.length > 0) {
        days.push(dayData);
    }
  });

  return { days };
}
