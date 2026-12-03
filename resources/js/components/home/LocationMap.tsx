import 'leaflet/dist/leaflet.css';
import type { Map as LeafletMap } from 'leaflet';
import { useEffect, useRef, useState } from 'react';

import { prefersReducedMotion } from './motion';

const locations = {
    plant: {
        latLng: [-5.9682, 106.096] as [number, number],
        color: '#FF561D',
        name: 'Plant & terminal',
        area: 'Bojonegara, Cilegon',
    },
    office: {
        latLng: [-6.1099, 106.7337] as [number, number],
        color: '#134E9E',
        name: 'Jakarta office',
        area: 'Kamal Muara, Jakarta Utara',
    },
};

type LocationKey = keyof typeof locations;

type Pin = { title: string; content: string | null };

/** Pins keep their fixed coordinates; editors only rename them, in page order (plant first). */
export default function LocationMap({ pins }: { pins: Pin[] }) {
    const labels = (key: LocationKey, index: number) => ({
        name: pins[index]?.title ?? locations[key].name,
        area: pins[index]?.content ?? locations[key].area,
    });
    const container = useRef<HTMLDivElement>(null);
    const map = useRef<LeafletMap | null>(null);
    const [active, setActive] = useState<LocationKey>('plant');

    useEffect(() => {
        let disposed = false;
        let observer: IntersectionObserver | undefined;

        // Leaflet touches `window` on import, so load it only in the browser.
        void import('leaflet').then((L) => {
            if (disposed || !container.current) return;
            const reduce = prefersReducedMotion();
            const bounds = L.latLngBounds([-6.3, 105.9], [-5.8, 106.9]);
            const instance = (map.current = L.map(container.current, {
                center: [-6.02, 106.42],
                zoom: 11,
                minZoom: 10,
                maxZoom: 15,
                maxBounds: bounds,
                maxBoundsViscosity: 1,
                scrollWheelZoom: false,
                zoomControl: false,
                zoomAnimation: !reduce,
                fadeAnimation: !reduce,
            }));
            L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors',
            }).addTo(instance);
            instance.attributionControl.setPrefix('');
            L.control.zoom({ position: 'topright' }).addTo(instance);

            (Object.keys(locations) as LocationKey[]).forEach((key, index) => {
                const loc = { ...locations[key], ...labels(key, index) };
                const tip = document.createElement('span');
                tip.textContent = loc.name;
                L.marker(loc.latLng, {
                    icon: L.divIcon({
                        className: '',
                        html: `<div class="pin" style="--c:${loc.color}"><b></b><i></i></div>`,
                        iconSize: [18, 18],
                        iconAnchor: [9, 9],
                    }),
                    keyboard: false,
                    title: loc.name,
                })
                    .addTo(instance)
                    .bindTooltip(tip, {
                        permanent: true,
                        direction: 'top',
                        offset: [0, -14],
                        className: 'pin-tip',
                    });
            });

            observer = new IntersectionObserver(
                ([entry]) => {
                    if (!entry.isIntersecting) return;
                    observer?.disconnect();
                    instance.invalidateSize();
                    setTimeout(() => {
                        if (reduce) instance.setView(locations.plant.latLng, 12);
                        else instance.flyTo(locations.plant.latLng, 12, { duration: 1.8 });
                    }, 500);
                },
                { threshold: 0.5 },
            );
            observer.observe(container.current);
        });

        return () => {
            disposed = true;
            observer?.disconnect();
            map.current?.remove();
            map.current = null;
        };
    }, []);

    const focus = (key: LocationKey) => {
        setActive(key);
        const instance = map.current;
        if (!instance) return;
        if (prefersReducedMotion()) instance.setView(locations[key].latLng, 13);
        else instance.flyTo(locations[key].latLng, 13, { duration: 1.4 });
    };

    return (
        <div className="relative isolate flex flex-col gap-2">
            <div className="relative isolate aspect-[16/7] min-h-[420px] w-full overflow-hidden rounded-[20px] bg-[#EEF1F5] max-sm:aspect-square max-sm:min-h-0">
                <div ref={container} id="pliMap" role="region" aria-label="Map of PLI locations" />
            </div>
            <div className="z-[500] flex flex-col gap-2 sm:absolute sm:bottom-4 sm:left-4 sm:max-w-[calc(100%-32px)] sm:flex-row sm:flex-wrap">
                {(Object.keys(locations) as LocationKey[]).map((key, index) => (
                    <button
                        key={key}
                        type="button"
                        className="loc-btn"
                        aria-pressed={active === key}
                        onClick={() => focus(key)}
                    >
                        <span
                            className="flex size-10 flex-none items-center justify-center rounded-xl text-white"
                            style={{ background: locations[key].color }}
                        >
                            {key === 'plant' ? <FactoryIcon /> : <BuildingIcon />}
                        </span>
                        <span className="flex flex-col gap-0.5">
                            <span className="text-[15px] font-semibold">{labels(key, index).name}</span>
                            <span className="text-[13px] text-slate">{labels(key, index).area}</span>
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}

const iconProps = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
} as const;

function FactoryIcon() {
    return (
        <svg {...iconProps}>
            <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        </svg>
    );
}

function BuildingIcon() {
    return (
        <svg {...iconProps}>
            <rect width="16" height="20" x="4" y="2" rx="2" />
            <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
        </svg>
    );
}
