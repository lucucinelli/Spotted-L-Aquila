
import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const ABRUZZO_CENTER = [42.192, 13.728];

const ABRUZZO_BOUNDS = [
    [41.65, 13.0], // sud-ovest
    [42.9, 14.8],  // nord-est
];

const abruzzoMarkers = [
    { id: 'aq', title: "L'Aquila", type: 'city', lat: 42.3498, lng: 13.3995 },
    { id: 'pe', title: 'Pescara', type: 'event', lat: 42.4618, lng: 14.2161 },
    { id: 'gs', title: 'Gran Sasso', type: 'lost', lat: 42.467, lng: 13.565 },
    { id: 'av', title: 'Avezzano', type: 'found', lat: 42.033, lng: 13.426 },
];

const TYPE_CONFIG = {
    city: { label: 'Città', color: '#2563eb', emoji: '🏛️' },
    event: { label: 'Eventi', color: '#d97706', emoji: '🎉' },
    lost: { label: 'Smarrito', color: '#dc2626', emoji: '❓' },
    found: { label: 'Trovato', color: '#16a34a', emoji: '📦' },
};

export function AbruzzoLeafletMap({ items = abruzzoMarkers, selectedId, onSelect }) {
    const containerRef = useRef(null);
    const mapRef = useRef(null);
    const markersLayerRef = useRef(null);

    const [activeType, setActiveType] = useState('all');
    const [tileError, setTileError] = useState(false);

    const filteredItems = useMemo(() => {
        if (activeType === 'all') return items;
        return items.filter((item) => item.type === activeType);
    }, [items, activeType]);

    // 1. Creazione mappa (una sola volta) + cleanup
    useEffect(() => {
        if (!containerRef.current || mapRef.current) return;

        const map = L.map(containerRef.current, {
            center: ABRUZZO_CENTER,
            zoom: 9,
            maxBounds: ABRUZZO_BOUNDS,
            maxBoundsViscosity: 0.8,
        });

        const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            minZoom: 7,
            maxZoom: 18,
            attribution: '&copy; OpenStreetMap contributors',
        });

        tileLayer.on('tileerror', () => setTileError(true));
        tileLayer.addTo(map);

        const markersLayer = L.layerGroup().addTo(map);

        mapRef.current = map;
        markersLayerRef.current = markersLayer;

        return () => {
            map.remove();
            mapRef.current = null;
            markersLayerRef.current = null;
        };
    }, []);

    // 2. Sincronizzazione marker con lo stato React
    useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    filteredItems.forEach((item) => {
        const cfg = TYPE_CONFIG[item.type] ?? { label: 'Altro', color: '#475569', emoji: '📍' };
        const isSelected = item.id === selectedId;
        const size = isSelected ? 42 : 32;

        const icon = L.divIcon({
        className: 'osm-custom-marker',
        html: `
            <div style="
            width:${size}px;
            height:${size}px;
            border-radius:9999px;
            background:#ffffff;
            border:3px solid ${cfg.color};
            box-shadow:0 4px 12px rgba(0,0,0,0.18);
            display:flex;
            align-items:center;
            justify-content:center;
            font-size:${isSelected ? 20 : 15}px;
            transform:${isSelected ? 'scale(1.08)' : 'scale(1)'};
            transition:transform 150ms ease;
            ">${cfg.emoji}</div>
        `,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        });

        const marker = L.marker([item.lat, item.lng], { icon })
        .bindPopup(`<strong>item.title</strong><br/><span>{cfg.label}</span>`)
        .on('click', () => onSelect?.(item.id));

        marker.addTo(layer);

        if (isSelected) {
        map.panTo([item.lat, item.lng], { animate: true });
        marker.openPopup();
        }
    });
    }, [filteredItems, selectedId, onSelect]);

    return (
    <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
        <button
            type="button"
            onClick={() => setActiveType('all')}
            className={`rounded-full px-3 py-1 text-sm border ${
            activeType === 'all' ? 'bg-slate-900 text-white' : 'bg-white text-slate-700'
            }`}
        >
            Tutti
        </button>

        {Object.entries(TYPE_CONFIG).map(([type, cfg]) => (
            <button
            key={type}
            type="button"
            onClick={() => setActiveType(type)}
            className={`rounded-full px-3 py-1 text-sm border ${
                activeType === type ? 'bg-slate-900 text-white' : 'bg-white text-slate-700'
            }`}
            >
            {cfg.emoji} {cfg.label}
            </button>
        ))}
        </div>

        {tileError && (
        <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900">
            Alcuni riquadri della mappa non sono al momento raggiungibili; gli altri contenuti restano disponibili.
        </div>
        )}

        <div
        ref={containerRef}
        className="h-[480px] w-full rounded-2xl border border-slate-200 overflow-hidden"
        />
    </div>
    );
}
