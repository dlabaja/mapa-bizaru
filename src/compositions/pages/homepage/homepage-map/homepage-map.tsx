import {InteractiveMap} from "@/components/interactive-map/interactive-map";
import {MapDrawer} from "@/compositions/pages/homepage/map-drawer/map-drawer";
import styles from "./homepage-map.module.scss"
import {HomepageMapStore, HomepageMapStoreMode} from "@/compositions/pages/homepage/homepage-map/homepage-map.store";
import {observer} from "mobx-react-lite";
import {useRef} from "react";
import {useService} from "@/hooks/container-hooks";
import {useMount, useUnmount} from "@/hooks/lifecycle-hooks";
import {NotificationType} from "@/enums/notification-type";
import {MapPopover} from "@/compositions/pages/homepage/map-popover/map-popover";
import {MapPointFormStore} from "@/compositions/pages/homepage/map-point-form/map-point-form.store";

interface Props {
    store: HomepageMapStore
}

export const HomepageMap = observer((props: Props) => {
    const {store} = props;
    const notifyService = useService("notifyService");
    const fileService = useService("fileService");
    const routerService = useService("routerService");
    const mapParentRef = useRef<HTMLDivElement | null>(null);
    const popoverRef = useRef<HTMLDivElement>(null);
    const pointFormStoreRef = useRef<MapPointFormStore | null>(null);
    
    useMount(() => {
        notifyService.registerNotification((type) => {
            if (type !== NotificationType.ADD_POINT) {
                return;
            }

            openPointForm();
        })
    })

    useUnmount(() => {
        store.drawerOpen = false;
    })

    function openPointForm(formStore?: MapPointFormStore) {
        store.pointFormStore = formStore ?? new MapPointFormStore({id: null}, fileService, notifyService, routerService)
        store.mode = HomepageMapStoreMode.ADD_POINT
        store.drawerOpen = true;
    }
    
    return <div className={styles.container} ref={mapParentRef}>
        <MapPopover
            ref={popoverRef}
            onClick={() => openPointForm(pointFormStoreRef.current || undefined)}
            onCopyLongClick={async () => {
                await navigator.clipboard.writeText(pointFormStoreRef.current?.long.toString() || "")
                notifyService.notify(NotificationType.SUCCESS, {message: "Zem. šířka zkopírována do schránky"});
            }}
            onCopyLatClick={async () => {
                await navigator.clipboard.writeText(pointFormStoreRef.current?.lat.toString() || "")
                notifyService.notify(NotificationType.SUCCESS, {message: "Zem. délka zkopírována do schránky"});
            }}
        />
        <InteractiveMap
            points={store.points}
            // useState + async je na kokot
            onPointClick={async (point) => {
                // klik na point ho otevře/zavře
                if (store.currentPoint?.id === point.id) {
                    store.drawerOpen = !store.drawerOpen;
                    return
                }

                store.mode = HomepageMapStoreMode.VIEW
                store.tabIndex = 0;
                store.drawerOpen = true;
                await store.changePoint(point)
            }}
            parentRef={mapParentRef}
            popoverRef={popoverRef}
            onPopoverShow={(long, lat) =>
                pointFormStoreRef.current = new MapPointFormStore({
                    id: null,
                    long: long.toString(),
                    lat: lat.toString()
                }, fileService, notifyService, routerService)}
        />
        <MapDrawer
            store={store}
            open={store.drawerOpen}
            onToggle={() => store.drawerOpen = !store.drawerOpen}
        />
    </div>
})