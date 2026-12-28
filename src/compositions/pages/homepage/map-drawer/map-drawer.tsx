import {Drawer} from "@/components/drawer/drawer";
import {observer} from "mobx-react-lite";
import {MapPointInfo} from "@/compositions/pages/homepage/map-point-info/map-point-info";
import {MapPosts} from "@/compositions/pages/homepage/map-posts/map-posts";
import {Tabs} from "@/components/tabs/tabs";
import {HomepageMapStore, HomepageMapStoreMode} from "@/compositions/pages/homepage/homepage-map/homepage-map.store";
import {MapPointForm} from "@/compositions/pages/homepage/map-point-form/map-point-form";
import {MapPointFormStore} from "@/compositions/pages/homepage/map-point-form/map-point-form.store";
import {useService} from "@/hooks/container-hooks";
import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import {AlignItems, FlexGap} from "@/enums/flex";
import {FlexColumn} from "@/components/flex/flex-column";
import {FlexItem} from "@/components/flex/flex-item";
import {Loader} from "@/components/loader/loader.";
import {removePointAction} from "@/actions/public/point-actions";
import {MapPostForm} from "@/compositions/pages/homepage/map-post-form/map-post-form";
import {useSession, useUserData} from "@/hooks/user-hooks";
import {MapPointStore} from "@/compositions/pages/homepage/map-point-info/map-point-store";

interface Props {
    store: HomepageMapStore
    open: boolean
    onToggle: () => void
}

export const MapDrawer = observer((props: Props) => {
    const {open, onToggle, store} = props;
    const fileService = useService("fileService");
    const notifyService = useService("notifyService");
    const routerService = useService("routerService");
    const {user} = useSession();
    const userDataStore = useUserData();

    function getTabContent(tabIndex: number) {
        if (!store.currentPoint) {
            return null;
        }

        switch (tabIndex) {
            case 0:
                return <MapPointInfo
                    store={new MapPointStore(store.currentPoint, userDataStore)}
                    htmlMarkdown={store.currentMarkdown?.html || ""}
                    onEditPointClick={(point) => {
                        store.pointFormStore = new MapPointFormStore({
                            id: point.id,
                            long: point.long.toString(),
                            lat: point.lat.toString(),
                            name: point.name,
                            description: store.currentMarkdown?.raw || "",
                            editMode: true
                        }, fileService, notifyService, routerService)
                        store.mode = HomepageMapStoreMode.EDIT_POINT;
                    }}
                    onDeletePointClick={async (point) => {
                        await removePointAction(point.id)
                        routerService.reload();
                    }}
                    key={0}
                />
            case 1:
                return <MapPosts store={store} key={1}/>
        }
    }

    function renderContent() {
        if (!store.currentPoint && store.mode === HomepageMapStoreMode.VIEW) {
            return <MapDrawerEmpty/>
        }

        if (store.mode === HomepageMapStoreMode.VIEW) {
            return <FlexColumn gap={FlexGap.SMALL_16} fullWidth>
                <Tabs
                    selected={store.tabIndex}
                    titles={["Info", "Příspěvky"]}
                    onChange={(i) => {
                        store.tabIndex = i;
                    }}
                />
                {store.isLoading
                    ? <FlexItem alignItems={AlignItems.CENTER}>
                        <Loader/>
                    </FlexItem>
                    : getTabContent(store.tabIndex)}
            </FlexColumn>
        }
        
        if (!user) {
            return null
        }

        if (store.mode === HomepageMapStoreMode.ADD_POST || store.mode === HomepageMapStoreMode.EDIT_POST) {
            return <MapPostForm
                store={store.postFormStore}
                onBackClick={() => store.mode = HomepageMapStoreMode.VIEW}
                onPostEdit={(id, content) => {
                    store.mode = HomepageMapStoreMode.VIEW;
                    const post = store.posts?.find(x => x.id === id);
                    if (!post) {
                        return;
                    }
                    post.content = content;
                }}
            />
        }

        if (store.mode === HomepageMapStoreMode.ADD_POINT || store.mode === HomepageMapStoreMode.EDIT_POINT) {
            return <MapPointForm
                store={store.pointFormStore}
                onBackClick={() => store.mode = HomepageMapStoreMode.VIEW}
            />
        }

        return null
    }

    return <Drawer open={open} onToggle={onToggle}>
        {renderContent()}
    </Drawer>
})

const MapDrawerEmpty = () => {
    return <Text fontSize={FontSize.M_24}>
        Nejdřív klikni na nějaký bizár na mapě :)
    </Text>
}