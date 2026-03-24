import { useEffect, useRef } from "react";
import L from "leaflet";

interface MapViewProps {
  activeLayers: string[];
  onMapReady?: (map: L.Map) => void;
}

export function MapView({ activeLayers, onMapReady }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layersRef = useRef<{ [key: string]: L.LayerGroup }>({});

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map centered on Ghana
    const map = L.map(mapRef.current, {
      zoomControl: false // We'll add custom controls
    }).setView([7.95, -1.02], 7);

    // Add OpenStreetMap tile layer (offline-capable)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
      // For offline use, you would configure a local tile server here
      // tileUrl: 'http://localhost:8080/tiles/{z}/{x}/{y}.png'
    }).addTo(map);

    mapInstanceRef.current = map;

    // Initialize layer groups
    initializeLayers(map);

    if (onMapReady) {
      onMapReady(map);
    }

    // Cleanup
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update visible layers when activeLayers changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    Object.keys(layersRef.current).forEach(layerId => {
      const layer = layersRef.current[layerId];
      if (activeLayers.includes(layerId)) {
        if (!mapInstanceRef.current!.hasLayer(layer)) {
          layer.addTo(mapInstanceRef.current!);
        }
      } else {
        if (mapInstanceRef.current!.hasLayer(layer)) {
          mapInstanceRef.current!.removeLayer(layer);
        }
      }
    });
  }, [activeLayers]);

  const initializeCollectionRouteLayer = (map: L.Map) => {
    const routeLayer = L.layerGroup();
    
    // Define survey route path
    const routePath: [number, number][] = [
      [7.85, -1.25],
      [7.90, -1.15],
      [7.95, -1.05],
      [8.00, -0.95],
      [8.05, -0.90],
      [8.10, -0.85],
      [8.15, -0.80]
    ];

    // Draw the main route line with gradient effect
    const mainRoute = L.polyline(routePath, {
      color: '#8b5cf6',
      weight: 4,
      opacity: 0.8,
      dashArray: '10, 5',
      className: 'collection-route-line'
    }).bindPopup('Survey Collection Route').addTo(routeLayer);

    // Add directional arrows along the route
    routePath.forEach((point, index) => {
      if (index < routePath.length - 1) {
        const nextPoint = routePath[index + 1];
        const midPoint: [number, number] = [
          (point[0] + nextPoint[0]) / 2,
          (point[1] + nextPoint[1]) / 2
        ];
        
        // Calculate arrow rotation
        const dx = nextPoint[1] - point[1];
        const dy = nextPoint[0] - point[0];
        const angle = Math.atan2(dy, dx) * 180 / Math.PI;

        L.marker(midPoint, {
          icon: L.divIcon({
            className: 'route-arrow-icon',
            html: `<div style="transform: rotate(${angle}deg); width: 20px; height: 20px; display: flex; align-items: center; justify-content: center;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#8b5cf6">
                      <path d="M12 2l10 10-10 10V2z"/>
                    </svg>
                  </div>`,
            iconSize: [20, 20],
            iconAnchor: [10, 10]
          })
        }).addTo(routeLayer);
      }
    });

    // Add waypoint markers at each point
    routePath.forEach((point, index) => {
      const waypointNumber = index + 1;
      const isStart = index === 0;
      const isEnd = index === routePath.length - 1;
      
      let waypointColor = '#8b5cf6'; // violet
      if (isStart) waypointColor = '#22c55e'; // green for start
      if (isEnd) waypointColor = '#ef4444'; // red for end

      L.marker(point, {
        icon: L.divIcon({
          className: 'route-waypoint-icon',
          html: `<div style="
                    width: 32px; 
                    height: 32px; 
                    background: ${waypointColor}; 
                    border-radius: 50%; 
                    border: 3px solid white; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                    font-weight: bold;
                    color: white;
                    font-size: 12px;
                  ">
                  ${isStart ? 'S' : isEnd ? 'E' : waypointNumber}
                </div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        })
      }).bindPopup(`
        <div style="font-size: 12px;">
          <strong>${isStart ? 'Start Point' : isEnd ? 'End Point' : `Waypoint ${waypointNumber}`}</strong><br/>
          <span style="color: #666;">Lat: ${point[0].toFixed(4)}°, Lon: ${point[1].toFixed(4)}°</span><br/>
          ${!isStart && !isEnd ? `<span style="color: #666;">Survey Station ${waypointNumber}</span>` : ''}
        </div>
      `).addTo(routeLayer);
    });

    // Add distance markers
    L.marker([7.925, -1.20], {
      icon: L.divIcon({
        className: 'route-distance-label',
        html: `<div style="
                  background: white; 
                  padding: 4px 8px; 
                  border-radius: 12px; 
                  border: 2px solid #8b5cf6;
                  font-size: 10px;
                  font-weight: bold;
                  color: #8b5cf6;
                  white-space: nowrap;
                  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
                ">
                Total: 52.3 km
              </div>`,
        iconSize: [60, 20],
        iconAnchor: [30, 10]
      })
    }).addTo(routeLayer);

    layersRef.current['collection-route'] = routeLayer;
  };

  const initializeLayers = (map: L.Map) => {
    // Road Network Layer
    const roadsLayer = L.layerGroup();
    // Sample road lines (in real app, this would be loaded from OSM data)
    const sampleRoads = [
      [[7.95, -1.02], [8.5, -0.5]],
      [[7.5, -1.5], [8.0, -1.0]],
      [[7.8, -1.3], [8.2, -0.8]],
      [[7.6, -1.1], [8.3, -0.9]],
    ];
    sampleRoads.forEach(coords => {
      L.polyline(coords as [number, number][], { 
        color: '#3b82f6', 
        weight: 3,
        opacity: 0.8
      }).addTo(roadsLayer);
    });
    layersRef.current['roads'] = roadsLayer;

    // Functional Classification Layer
    const functionalLayer = L.layerGroup();
    // Highway (red), Primary (orange), Secondary (yellow)
    L.polyline([[7.7, -1.4], [8.4, -0.6]], { 
      color: '#dc2626', 
      weight: 4,
      opacity: 0.7,
      dashArray: '10, 5'
    }).bindPopup('Highway').addTo(functionalLayer);
    L.polyline([[7.6, -1.2], [8.1, -0.9]], { 
      color: '#f97316', 
      weight: 3,
      opacity: 0.7
    }).bindPopup('Primary Road').addTo(functionalLayer);
    layersRef.current['functional'] = functionalLayer;

    // Road Condition Layer
    const conditionLayer = L.layerGroup();
    // Good (green), Fair (yellow), Poor (red)
    L.polyline([[7.85, -1.15], [8.35, -0.75]], { 
      color: '#22c55e', 
      weight: 3,
      opacity: 0.7
    }).bindPopup('Good Condition').addTo(conditionLayer);
    L.polyline([[7.55, -1.35], [8.05, -0.95]], { 
      color: '#eab308', 
      weight: 3,
      opacity: 0.7
    }).bindPopup('Fair Condition').addTo(conditionLayer);
    L.polyline([[7.75, -1.25], [8.15, -0.85]], { 
      color: '#ef4444', 
      weight: 3,
      opacity: 0.7
    }).bindPopup('Poor Condition').addTo(conditionLayer);
    layersRef.current['condition'] = conditionLayer;

    // Network Nodes Layer
    const nodesLayer = L.layerGroup();
    const nodePositions: [number, number][] = [
      [7.95, -1.02], [8.5, -0.5], [7.5, -1.5], [8.0, -1.0],
      [7.8, -1.3], [8.2, -0.8], [7.6, -1.1], [8.3, -0.9]
    ];
    nodePositions.forEach((pos, i) => {
      L.circleMarker(pos, {
        radius: 6,
        fillColor: '#f97316',
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
      }).bindPopup(`Node ${i + 1}`).addTo(nodesLayer);
    });
    layersRef.current['nodes'] = nodesLayer;

    // Drainage Systems Layer
    const drainageLayer = L.layerGroup();
    const drainagePositions: [number, number][] = [
      [7.9, -1.1], [8.1, -0.9], [7.7, -1.3], [8.3, -0.7]
    ];
    drainagePositions.forEach((pos, i) => {
      L.marker(pos, {
        icon: L.divIcon({
          className: 'custom-drainage-icon',
          html: `<div style="width: 24px; height: 24px; background: #06b6d4; border-radius: 50%; border: 2px solid white; display: flex; align-items: center; justify-content: center;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                  </svg>
                </div>`,
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        })
      }).bindPopup(`Drainage System ${i + 1}`).addTo(drainageLayer);
    });
    layersRef.current['drainage'] = drainageLayer;

    // Bridges Layer
    const bridgesLayer = L.layerGroup();
    const bridgePositions: [number, number][] = [
      [8.0, -1.05], [7.85, -1.2], [8.15, -0.85]
    ];
    bridgePositions.forEach((pos, i) => {
      L.marker(pos, {
        icon: L.divIcon({
          className: 'custom-bridge-icon',
          html: `<div style="width: 28px; height: 28px; background: #ef4444; border-radius: 4px; border: 2px solid white; display: flex; align-items: center; justify-content: center;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                    <path d="M3 21h18M3 10h18M5 6l7-3 7 3M6 10v11M10 10v11M14 10v11M18 10v11"/>
                  </svg>
                </div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        })
      }).bindPopup(`Bridge ${i + 1}`).addTo(bridgesLayer);
    });
    layersRef.current['bridges'] = bridgesLayer;

    // Initialize Data Collection Route Layer
    initializeCollectionRouteLayer(map);
  };

  return (
    <div 
      ref={mapRef} 
      className="w-full h-full rounded-b-lg"
      style={{ minHeight: '400px' }}
    />
  );
}
