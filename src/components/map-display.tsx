
"use client";

import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { useMemo } from 'react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { MapPin } from 'lucide-react';

type MapDisplayProps = {
  points: {
    lat: number;
    lng: number;
    name: string;
  }[];
};

export default function MapDisplay({ points }: MapDisplayProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const center = useMemo(() => {
    if (points.length === 0) {
      return { lat: 51.5072, lng: -0.1276 }; // Default to London
    }
    const { latSum, lngSum } = points.reduce(
      (acc, point) => ({
        latSum: acc.latSum + point.lat,
        lngSum: acc.lngSum + point.lng,
      }),
      { latSum: 0, lngSum: 0 }
    );
    return { lat: latSum / points.length, lng: lngSum / points.length };
  }, [points]);
  
  const zoomLevel = useMemo(() => {
     if (points.length <= 1) return 12;
     return 10;
  }, [points]);

  if (!apiKey) {
    return (
      <Alert variant="destructive" className="h-full flex flex-col justify-center">
        <MapPin className="h-4 w-4" />
        <AlertTitle>Map is not available</AlertTitle>
        <AlertDescription>
          A Google Maps API key is not configured. Please add it to your .env file to see the map.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        mapId={'voyai-map'}
        style={{ width: '100%', height: '100%' }}
        defaultCenter={center}
        defaultZoom={zoomLevel}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
      >
        {points.map((point, index) => (
          <AdvancedMarker key={index} position={point} title={point.name}>
             <Pin />
          </AdvancedMarker>
        ))}
      </Map>
    </APIProvider>
  );
}
