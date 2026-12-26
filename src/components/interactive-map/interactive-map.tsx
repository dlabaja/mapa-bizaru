import {Map, setWorkerUrl, StyleSpecification} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import styles from "./interactive-map.module.scss"
import {useIsDesktop} from "@/hooks/device-hooks";
import {useMount, useUnmount} from "@/hooks/lifecycle-hooks";
import {Point} from "@/models/point";
import point from "@/assets/icons/point.webp"
import {useService} from "@/hooks/container-hooks";
import {RefObject, useRef} from "react";

interface Props {
    points: Point[]
    onPointClick: (point: Point) => void
    parentRef: RefObject<HTMLElement|null>
    popoverRef: RefObject<HTMLElement|null>
    onPopoverShow: (long: number, lat: number) => void
}

setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");

const elemId = "map-id";
const defaultStyleUrl = "https://tiles.openfreemap.org/styles/liberty";

export function InteractiveMap(props: Props) {
    const {points, onPointClick, parentRef, popoverRef, onPopoverShow} = props;
    const isDesktop = useIsDesktop()
    const componentParkService = useService("componentParkService");
    const ref = useRef<HTMLDivElement>(null);

    useMount(() => {
        if (!componentParkService.unpark(elemId, parentRef.current!)) {
            initMap(points, onPointClick, isDesktop, ref.current!, popoverRef, onPopoverShow);
        }
    })

    useUnmount(() => {
        componentParkService.park(elemId)
    })

    return <div id={elemId} className={styles.map} ref={ref}/>
}

async function initMap(points: Point[], onPointClick: (point: Point) => void, isDesktop: boolean, 
                       ref: HTMLDivElement, popoverRef: RefObject<HTMLElement|null>, onPopoverShow: (long: number, lat: number) => void) {
    const style = await fetchStyle() ?? defaultStyleUrl;

    const map = new Map({
        container: ref,
        style: style,
        center: [15.47, 49.81], // střed čr
        zoom: isDesktop ? 7 : 6.5
    });

    map.resize();

    map.on("load", async () => {
        await renderMap(map, points);
    })

    map.on("styleimagemissing", async (e) => {
        const src = e.id;
        // jinak to načítá i missing ikony mapy
        if (!src.includes("/media/point")) {
            return;
        }
        
        try {
            const img = await map.loadImage(src);
            if (!map.hasImage(src)) {
                map.addImage(src, img.data)
            }
        } catch {
            console.error(`${src} can't load`)
        }
    })

    map.on("dblclick", "points", (e) => {
        e.preventDefault();
    })

    map.on("click", "points", (e) => {
        if (!e.features) {
            return;
        }

        const point = e.features[0].properties.point as Point;
        onPointClick(point);
    });
    
    map.on("mousedown", () => {
        popoverRef.current?.hidePopover();
    })
    
    map.on("contextmenu", (e) => {
        const rect = ref.getBoundingClientRect();
        const x = rect.left + e.point.x;
        const y = rect.top + e.point.y;

        const popover = popoverRef.current;
        if (!popover) {
            return;
        }
        
        popover.style.left = `${x}px`;
        popover.style.top = `${y}px`;
        
        popover.showPopover();
        onPopoverShow(e.lngLat.lng, e.lngLat.lat)
    })
    
    map.on('mouseenter', 'points', () => {
        map.getCanvas().style.cursor = 'pointer';
    });

    map.on('mouseleave', 'points', () => {
        map.getCanvas().style.cursor = '';
    });
}

async function renderMap(map: Map, points: Point[]) {
    const image = await map.loadImage(point.src);

    map.addImage("custom-marker", image.data);
    map.addSource("points", {
        type: "geojson",
        data: {
            type: "FeatureCollection",
            features: points.map(point => {
                return {
                    id: point.id,
                    type: "Feature",
                    geometry: {
                        type: "Point",
                        coordinates: [point.long, point.lat]
                    },
                    properties: {
                        src: point.img?.src,
                        point: point
                    }
                }
            })
        }
    });

    // 256x256
    map.addLayer({
        id: "points-img",
        type: "symbol",
        source: "points",
        layout: {
            'icon-image': ["get", "src"],
            "icon-size": [
                "interpolate",
                ["linear"],
                ["zoom"],
                2, 0.0675,
                6, 0.125,
                10, 0.25,
                14, 0.375,
                18, 0.75
            ],
            "icon-anchor": "bottom",
            "icon-offset": [0, -140], // 140 nahoru
            "icon-allow-overlap": true,
            "icon-ignore-placement": true
        }
    });

    map.addLayer({
        id: "points",
        type: "symbol",
        source: "points",
        layout: {
            'icon-image': "custom-marker",
            "icon-size": [
                "interpolate",
                ["linear"],
                ["zoom"],
                2, 0.05,
                6, 0.1,
                10, 0.2,
                14, 0.3,
                18, 0.6
            ],
            "icon-anchor": "bottom",
            "icon-allow-overlap": true,
            "icon-ignore-placement": true
        }
    });
}

// obsahuje šablonu s vrstvama jak renderovat data
async function fetchStyle() {
    const styleResponse = await fetch(defaultStyleUrl);
    if (!styleResponse.ok) {
        return null;
    }
    const style: StyleSpecification = await styleResponse.json()

    for (const layer of style.layers) {
        // vrstva musí být textová
        if (layer.type !== "symbol") {
            continue;
        }

        // vrstva musí mít text
        const textField = layer.layout?.["text-field"];
        if (!textField) {
            continue;
        }

        if (!layer.id.startsWith("label")) {
            continue;
        }

        layer.layout = {
            ...layer.layout,
            "text-field": [
                "coalesce", // vrátí první výraz kterej není null (cz, fallback en)
                ["get", "name:cs"],
                ["get", "name"]
            ]
        };
    }

    return style;
}