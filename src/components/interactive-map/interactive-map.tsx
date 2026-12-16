"use client"

import {Map, setWorkerUrl} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import styles from "./interactive-map.module.scss"
import {useIsDesktop} from "@/hooks/device-hooks";
import {useMount} from "@/hooks/lifecycle-hooks";
import {Point} from "@/models/point";
import point from "@/assets/icons/point.webp"

interface Props {
    points: Point[]
}

setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");

const containerName = "map";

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
                        "src": point.img?.src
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

export function InteractiveMap(props: Props) {
    const {points} = props;
    const isDesktop = useIsDesktop()

    useMount(() => {
        const map = new Map({
            container: containerName,
            style: "https://tiles.openfreemap.org/styles/liberty",
            center: [15.47, 49.81], // střed čr
            zoom: isDesktop ? 7 : 6.5
        });

        map.on("load", async () => {
            await renderMap(map, points);
        })
        
        map.on("styleimagemissing", async (e) => {
            const src = e.id;
            // jinak to načítá i missing ikony mapy
            if (!e.id.startsWith("/maplibre/markers/")) {
                return;
            }
            console.log("sus")
            try {
                const img = await map.loadImage(src);
                if (!map.hasImage(e.id)) {
                    map.addImage(e.id, img.data)
                }
            }
            catch {
                
            }
            
        })
    })

    return <div id={containerName} className={styles.map}/>
}