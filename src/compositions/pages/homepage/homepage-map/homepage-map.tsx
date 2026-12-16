import {useState} from "react";
import {InteractiveMap} from "@/components/interactive-map/interactive-map";
import {MapDrawer} from "@/compositions/pages/homepage/map-drawer/map-drawer";
import {Point} from "@/models/point";
import styles from "./homepage-map.module.scss"

interface Props {
    points: Point[]
}

export function HomepageMap(props: Props) {
    const {points} = props;
    const [drawerOpen, setDrawerOpen] = useState(true);

    return <div className={styles.container}>
        <InteractiveMap points={points}/>
        <MapDrawer open={drawerOpen} onToggle={() => setDrawerOpen(!drawerOpen)}/>
    </div>
}