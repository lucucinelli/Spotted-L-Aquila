import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

function Map({ center = [42.3500, 13.4000], zoom = 10, markers = [] }) {
    // Riferimento al contenitore della mappa
    const containerRef = useRef(null);
    // Riferimento alla mappa Leaflet
    const mapRef = useRef(null);

    useEffect(() => {
        // Evita di ricreare la mappa se è già stata creata oppure se il contenitore non è disponibile
        if (!containerRef.current || mapRef.current) return;

        // Creazione della mappa con centro e zoom specificati
        const map = L.map(containerRef.current, {
            center,
            zoom,
            zoomControl: false,
        });
        // sposto il controllo dello zoom in basso a destra
        L.control.zoom({ position: 'bottomright' }).addTo(map);
        
        // Utilizzo di OpenStreetMap come layer di base
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            minZoom: 7,
            maxZoom: 18,
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);
        
        
        // Aggiunta dei marker alla mappa
        markers.forEach(marker => {
            const color = marker.type === 'lost' ? '#dc2626' : '#2563eb';

            L.circleMarker(marker.location, {
                radius: 8,
                color,
                fillColor: color,
                fillOpacity: 1,
                weight: 2,
            }).addTo(map);
        });

        // Salvataggio del riferimento alla mappa per eventuali aggiornamenti futuri
        mapRef.current = map;
        
        return () => {
            map.remove();
            mapRef.current = null;
        };
    }, [center, zoom, markers]);

    return <div ref={containerRef} id="map" style={{ height: '500px', width: '100%' }}></div>;
}

export default Map;