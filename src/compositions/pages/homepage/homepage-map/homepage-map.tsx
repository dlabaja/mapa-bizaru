import {useState} from "react";
import {InteractiveMap} from "@/components/interactive-map/interactive-map";
import {MapDrawer} from "@/compositions/pages/homepage/map-drawer/map-drawer";
import {Point} from "@/models/point";
import styles from "./homepage-map.module.scss"
import {HomepageMapStore} from "@/compositions/pages/homepage/homepage-map/homepage-map.store";
import {useStore} from "@/hooks/store-hooks";
import {observer} from "mobx-react-lite";

interface Props {
    points: Point[]
}

export const HomepageMap = observer((props: Props) => {
    const {points} = props;
    const store = useStore(() => new HomepageMapStore());
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [currentPoint, setCurrentPoint] = useState<Point | null>(null);

    return <div className={styles.container}>
        <InteractiveMap
            points={points}
            onPointClick={async (point) => {
                await store.fetchPointData(point.id)
                setCurrentPoint(point)
                setDrawerOpen(true)
            }}
        />
        <MapDrawer
            open={drawerOpen}
            onToggle={() => setDrawerOpen(!drawerOpen)}
            point={currentPoint}
            posts={store.posts}
            markdown={store.markdown}
        />
    </div>
})