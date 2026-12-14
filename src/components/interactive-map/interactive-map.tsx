"use client"

import {Map, setWorkerUrl} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import styles from "./interactive-map.module.scss"
import {useIsDesktop} from "@/hooks/device-hooks";
import {useMount} from "@/hooks/lifecycle-hooks";
import {Point} from "@/models/point";

interface Props {
    points: Point[]
}

setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");

const containerName = "map";

export function InteractiveMap(props: Props) {
    const isDesktop = useIsDesktop()

    useMount(() => {
        const map = new Map({
            container: containerName,
            style: "https://tiles.openfreemap.org/styles/liberty",
            center: [15.47, 49.81], // střed čr
            zoom: isDesktop ? 7 : 6.5
        });
    })
    
    return <div id={containerName} className={styles.map}/>
} 