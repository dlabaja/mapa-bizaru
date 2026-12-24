import {InteractiveMap} from "@/components/interactive-map/interactive-map";
import {MapDrawer} from "@/compositions/pages/homepage/map-drawer/map-drawer";
import {Point} from "@/models/point";
import styles from "./homepage-map.module.scss"
import {HomepageMapStore} from "@/compositions/pages/homepage/homepage-map/homepage-map.store";
import {useStore} from "@/hooks/store-hooks";
import {observer} from "mobx-react-lite";
import {runInAction} from "mobx";
import {useRef} from "react";
import {useService} from "@/hooks/container-hooks";
import {useMount, useUnmount} from "@/hooks/lifecycle-hooks";
import {NotificationType} from "@/enums/notification-type";
import {MapPopover} from "@/compositions/pages/homepage/map-popover/map-popover";
import {NotificationData} from "@/services/notify-service";

interface Props {
    points: Point[]
}

interface Data {
    lat: number
    long: number
}

export const HomepageMap = observer((props: Props) => {
    const {points} = props;
    const notifyService = useService("notifyService");
    const fileService = useService("fileService");
    const store = useStore(() => new HomepageMapStore(fileService));
    const mapParentRef = useRef<HTMLDivElement|null>(null);
    const popoverRef = useRef<HTMLDivElement>(null);

    useMount(() => {
        notifyService.registerNotification((type, data: NotificationData<Data>) => {
            if (type !== NotificationType.ADD_POINT) {
                return;
            }
            
            runInAction(() => {
                store.mapPointAddStore.setLat(data.data?.lat?.toString() || null);
                store.mapPointAddStore.setLong(data.data?.long?.toString() || null);
                // zbytek zatím nepotřebuju

                store.point = null;
                store.drawerOpen = true;
            })
        })
    })
    
    useUnmount(() => {
        store.drawerOpen = false;
    })
    
    return <div className={styles.container} ref={mapParentRef}>
        <MapPopover ref={popoverRef}/>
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
            parentRef={mapParentRef}
            popoverRef={popoverRef}
        />
        <MapDrawer
            store={store}
            open={store.drawerOpen}
            onToggle={() => runInAction(() => store.drawerOpen = !store.drawerOpen)}
            posts={store.posts}
            markdown={store.markdown}
        />
    </div>
})