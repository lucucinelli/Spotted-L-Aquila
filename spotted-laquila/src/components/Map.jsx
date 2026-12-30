import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export function Map({ center, zoom, markers = [] }) {
    const containerRef = useRef(null);
    const mapRef = useRef(null);
    const markersLayerRef = useRef(null);

    useEffect(() => {
        const map = L.map(containerRef.current).setView(center, zoom);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        const markersLayer = L.layerGroup().addTo(map);
        mapRef.current = map;
        markersLayerRef.current = markersLayer;

        return () => {
            map.remove();
            mapRef.current = null;
            markersLayerRef.current = null;
        };
    }, []);

    useEffect(() => {
        mapRef.current?.setView(center, zoom);
    }, [center, zoom]);

    useEffect(() => {
        const markersLayer = markersLayerRef.current;
        if (!markersLayer) return;

        markersLayer.clearLayers();
        markers.forEach(marker => {
            L.marker(marker.location).addTo(markersLayer);
        });
    }, [markers]);

    return <div ref={containerRef} style={{ height: '500px', width: '100%' }} />;
}

export default Map;