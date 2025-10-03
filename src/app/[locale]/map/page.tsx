'use client';

import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';
import { useMemo, useState, useCallback } from 'react';
import { getAllMembers } from '@/lib/data';
import L from 'leaflet';
import SearchComponent from '@/components/SearchComponent';
import { Member } from '@/lib/types';

const MapContainer = dynamic(() => import('react-leaflet').then(m => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(m => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(m => m.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(m => m.Popup), { ssr: false });

export default function MapPage() {
  const [searchResults, setSearchResults] = useState<Member[]>([]);

  const allMembers = useMemo(() => getAllMembers(), []);
  const members = searchResults.length > 0 ? searchResults : allMembers;
  const points = members.filter(m => typeof m.lat === 'number' && typeof m.lng === 'number');

  const center: [number, number] = points.length > 0 ? [points[0].lat as number, points[0].lng as number] : [31.771959, 35.217018];

  // Create custom icons for different states
  const createDotIcon = useCallback((isHighlighted: boolean = false) => {
    const color = isHighlighted ? '#ef4444' : '#3b82f6'; // Red for search results, blue for all
    const borderColor = isHighlighted ? '#dc2626' : '#1e40af';

    return L.divIcon({
      className: 'custom-dot-marker',
      html: `<div style="width: 12px; height: 12px; background-color: ${color}; border: 2px solid ${borderColor}; border-radius: 50%; opacity: 0.8; box-shadow: 0 0 4px rgba(${isHighlighted ? '239, 68, 68' : '59, 130, 246'}, 0.5);"></div>`,
      iconSize: [12, 12],
      iconAnchor: [6, 6]
    });
  }, []);

  const isSearchResult = useCallback((member: Member) => {
    return searchResults.length > 0 && searchResults.some(result => result.encryptedMemberId === member.encryptedMemberId);
  }, [searchResults]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-blue-800 mb-4">מפת חברים</h1>

      {/* Search Component */}
      <div className="mb-6">
        <SearchComponent
          onResultsChange={setSearchResults}
          placeholder="חפש חברים במפה..."
          className="max-w-md"
        />
      </div>

      {/* Map Legend */}
      <div className="mb-4 flex items-center space-x-4 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 border-2 border-blue-800 rounded-full"></div>
          <span>כל החברים</span>
        </div>
        {searchResults.length > 0 && (
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 border-2 border-red-700 rounded-full"></div>
            <span>תוצאות חיפוש ({searchResults.length})</span>
          </div>
        )}
      </div>

      <div className="h-[70vh] w-full rounded-lg overflow-hidden border">
        <MapContainer
          center={center}
          zoom={9}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          {points.map((m, idx) => (
            <Marker
              key={`${m.encryptedMemberId}-${idx}`}
              position={[m.lat as number, m.lng as number]}
              icon={createDotIcon(isSearchResult(m))}
            >
              <Popup>
                <div className="text-sm">
                  <div className="font-bold">{m.name}</div>
                  <div>{m.company}</div>
                  <div className="text-gray-600">{m.profession}</div>
                  {m.address && <div className="mt-1">{m.address}</div>}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}



