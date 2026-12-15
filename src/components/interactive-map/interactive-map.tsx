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

    map.addLayer({
        id: "points-img",
        type: "symbol",
        source: "points",
        layout: {
            'icon-image': ["get", "src"],
            "icon-size": 0.1,
            "icon-anchor": "bottom",
            // get the year from the source's "year" property
            //'text-field': ['get', 'year'],
            'text-font': ['Noto Sans Regular'],
            'text-offset': [0, 1.25],
            'text-anchor': 'top',
        }
    });

    map.addLayer({
        id: "points",
        type: "symbol",
        source: "points",
        layout: {
            'icon-image': "custom-marker",
            "icon-size": 0.1,
            "icon-anchor": "bottom",
            // get the year from the source's "year" property
            //'text-field': ['get', 'year'],
            'text-font': ['Noto Sans Regular'],
            'text-offset': [0, 1.25],
            'text-anchor': 'top',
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
            if (!e.id.startsWith("_next")) {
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