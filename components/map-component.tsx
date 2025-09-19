"use client"

import { useState, useCallback, useEffect } from "react"
import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api"

// The HazardReport and MapComponentProps interfaces remain the same
interface HazardReport {
  id: string
  image: string
  caption: string
  location: {
    lat: number
    lng: number
    address: string
  }
  riskLevel: "low" | "medium" | "high"
  timestamp: Date
  detectedKeywords: string[]
}

interface MapComponentProps {
  reports: HazardReport[]
  onMarkerClick: (report: HazardReport) => void
  getMarkerColor: (level: string) => string
}

// Define map styles and options outside the component to prevent re-creation
const containerStyle = {
  width: "100%",
  height: "100%",
}

const mapOptions = {
  styles: [
    {
      featureType: "water",
      elementType: "geometry",
      stylers: [{ color: "#e9f4ff" }],
    },
    {
      featureType: "landscape",
      elementType: "geometry",
      stylers: [{ color: "#f5f5f5" }],
    },
  ],
  disableDefaultUI: true, // Optional: clean up the map UI
  zoomControl: true,
}

export function MapComponent({ reports, onMarkerClick, getMarkerColor }: MapComponentProps) {
  // 1. Hook to load the Google Maps script
  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    libraries: ["places"],
  })

  // 2. State to hold the map instance
  const [map, setMap] = useState<google.maps.Map | null>(null)

  // 3. Callback to store the map instance once it's ready
  const onLoad = useCallback(function callback(mapInstance: google.maps.Map) {
    // Center on Mumbai initially
    const initialBounds = new google.maps.LatLngBounds(
      new google.maps.LatLng(19.076, 72.8777)
    );
    mapInstance.fitBounds(initialBounds);
    setMap(mapInstance)
  }, [])

  // 4. Callback to clear the map instance on unmount
  const onUnmount = useCallback(function callback(map: google.maps.Map) {
    setMap(null)
  }, [])
  
  // 5. Effect to adjust map bounds when reports change
  useEffect(() => {
    if (map && reports.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      reports.forEach(report => {
        bounds.extend(new google.maps.LatLng(report.location.lat, report.location.lng));
      });
      map.fitBounds(bounds);
    }
  }, [map, reports]);


  if (loadError) {
    return <div>Error loading map</div>
  }

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={{ lat: 19.076, lng: 72.8777 }} // Default center
      zoom={6}
      options={mapOptions}
      onLoad={onLoad}
      onUnmount={onUnmount}
    >
      {/* 6. Render markers declaratively */}
      {reports.map((report) => (
        <Marker
          key={report.id}
          position={{ lat: report.location.lat, lng: report.location.lng }}
          title={report.caption}
          onClick={() => onMarkerClick(report)}
          icon={{
            path: google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: getMarkerColor(report.riskLevel),
            fillOpacity: 0.8,
            strokeColor: "#ffffff",
            strokeWeight: 2,
          }}
        />
      ))}
    </GoogleMap>
  ) : (
    // 7. Loading state provided by the hook
    <div className="flex items-center justify-center w-full h-full bg-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading Map...</p>
      </div>
    </div>
  )
}