import {Drawer} from "@/components/drawer/drawer";
import {Post} from "@/models/post";
import {observer} from "mobx-react-lite";
import {MapPointInfo} from "@/compositions/pages/homepage/map-point-info/map-point-info";
import {useState} from "react";
import {MapPosts} from "@/compositions/pages/homepage/map-posts/map-posts";
import {Tabs} from "@/components/tabs/tabs";
import {HomepageMapStore} from "@/compositions/pages/homepage/homepage-map/homepage-map.store";
import {MapPointAdd} from "@/compositions/pages/homepage/map-point-add/map-point-add";
import {MapPointAddStore} from "@/compositions/pages/homepage/map-point-add/map-point-add.store";

interface Props {
    store: HomepageMapStore
    open: boolean
    onToggle: () => void
    markdown: string | null
    posts: Post[] | null
}

export const MapDrawer = observer((props: Props) => {
    const {open, onToggle, markdown, posts, store} = props;
    const [tabIndex, setTabIndex] = useState<number>(0);

    function getTabContent(tabIndex: number) {
        if (!store.point) {
            return null;
        }

        switch (tabIndex) {
            case 0:
                return <MapPointInfo point={store.point} markdown={markdown} key={0}/>
            case 1:
                return <MapPosts posts={posts || []} key={1}/>
        }
    }

    return <Drawer open={open} onToggle={onToggle}>
        {store.point
            ? <>
                <Tabs
                    titles={["Info", "Příspěvky"]}
                    onChange={(i) => {
                        setTabIndex(i);
                    }}
                />
                {getTabContent(tabIndex)}
            </>
            : <MapPointAdd store={new MapPointAddStore()}/> // todo
        }
    </Drawer>
})