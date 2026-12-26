import {Drawer} from "@/components/drawer/drawer";
import {Post} from "@/models/post";
import {observer} from "mobx-react-lite";
import {MapPointInfo} from "@/compositions/pages/homepage/map-point-info/map-point-info";
import {useState} from "react";
import {MapPosts} from "@/compositions/pages/homepage/map-posts/map-posts";
import {Tabs} from "@/components/tabs/tabs";
import {HomepageMapStore, HomepageMapStoreMode} from "@/compositions/pages/homepage/homepage-map/homepage-map.store";
import {MapPointForm} from "@/compositions/pages/homepage/map-point-form/map-point-form";
import {MapPointFormStore} from "@/compositions/pages/homepage/map-point-form/map-point-form.store";
import {useService} from "@/hooks/container-hooks";

interface Props {
    store: HomepageMapStore
    open: boolean
    onToggle: () => void
    posts: Post[] | null
}

export const MapDrawer = observer((props: Props) => {
    const {open, onToggle, posts, store} = props;
    const [tabIndex, setTabIndex] = useState<number>(0);
    const fileService = useService("fileService");

    function getTabContent(tabIndex: number) {
        if (!store.currentPoint) {
            return null;
        }

        switch (tabIndex) {
            case 0:
                return <MapPointInfo 
                    point={store.currentPoint} 
                    htmlMarkdown={store.currentMarkdown?.html || ""} 
                    onEditPointClick={() => {
                        const point = store.currentPoint;
                        if (!point) {
                            return;
                        }

                        store.pointFormStore = new MapPointFormStore({
                            id: point.id,
                            long: point.long.toString(),
                            lat: point.lat.toString(),
                            name: point.name,
                            description: store.currentMarkdown?.raw || "",
                            editMode: true
                        }, fileService)
                        store.mode = HomepageMapStoreMode.EDIT_POINT;
                    }} 
                    key={0}
                />
            case 1:
                return <MapPosts posts={posts || []} key={1}/>
        }
    }

    return <Drawer open={open} onToggle={onToggle}>
        {store.mode === HomepageMapStoreMode.VIEW
            ? <>
                <Tabs
                    titles={["Info", "Příspěvky"]}
                    onChange={(i) => {
                        setTabIndex(i);
                    }}
                />
                {getTabContent(tabIndex)}
            </>
            : <MapPointForm 
                store={store.pointFormStore}
                onBackClick={() => store.mode = HomepageMapStoreMode.VIEW}
            />
        }
    </Drawer>
})