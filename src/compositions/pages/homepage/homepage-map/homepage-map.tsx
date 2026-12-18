import {InteractiveMap} from "@/components/interactive-map/interactive-map";
import {MapDrawer} from "@/compositions/pages/homepage/map-drawer/map-drawer";
import {Point} from "@/models/point";
import styles from "./homepage-map.module.scss"
import {HomepageMapStore} from "@/compositions/pages/homepage/homepage-map/homepage-map.store";
import {useStore} from "@/hooks/store-hooks";
import {observer} from "mobx-react-lite";
import {runInAction} from "mobx";
import {useRef} from "react";

interface Props {
    points: Point[]
}

export const HomepageMap = observer((props: Props) => {
    const {points} = props;
    const store = useStore(() => new HomepageMapStore());
    const anchor = useRef<HTMLDivElement|null>(null);

    return <div className={styles.container} ref={anchor}>
        <InteractiveMap
            points={points}
            // useState + async je na kokot
            onPointClick={async (point) => {
                if (store.point?.id === point.id) {
                    runInAction(() => {
                        store.drawerOpen = !store.drawerOpen;
                    })
                    return
                }

                runInAction(() => {
                    store.point = point;
                    store.drawerOpen = true;
                })
                await store.fetchPointData(point.id)
            }}
            parentRef={anchor}
        />
        <MapDrawer
            open={store.drawerOpen}
            onToggle={() => runInAction(() => store.drawerOpen = !store.drawerOpen)}
            point={store.point}
            posts={store.posts}
            markdown={store.markdown}
        />
    </div>
})