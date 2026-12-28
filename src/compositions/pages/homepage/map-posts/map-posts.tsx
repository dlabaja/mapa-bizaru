import {observer} from "mobx-react-lite";
import {PostComponent} from "@/compositions/post/post";
import {FlexColumn} from "@/components/flex/flex-column";
import {AlignItems, FlexGap} from "@/enums/flex";
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {Icon} from "@/components/icon/icon";
import {IconType} from "@/enums/icon-type";
import {HomepageMapStore, HomepageMapStoreMode} from "@/compositions/pages/homepage/homepage-map/homepage-map.store";
import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import {FlexRow} from "@/components/flex/flex-row";
import {MapPostFormStore} from "@/compositions/pages/homepage/map-post-form/map-post-form.store";
import {useService} from "@/hooks/container-hooks";
import {removePostAction} from "@/actions/public/post-actions";
import {useSession} from "@/hooks/user-hooks";

interface Props {
    store: HomepageMapStore
}

export const MapPosts = observer((props: Props) => {
    const {store} = props;
    const fileService = useService("fileService");
    const notifyService = useService("notifyService");
    const routerService = useService("routerService");
    const {user} = useSession();

    return <FlexColumn gap={FlexGap.SMALL_16} fullWidth>
        {user &&
            <Button
                type={ButtonType.ICON}
                onClick={() => {
                    if (!store.currentPoint) {
                        return;
                    }

                    store.postFormStore = new MapPostFormStore({id: null, pointId: store.currentPoint.id},
                        fileService, notifyService, routerService)
                    store.mode = HomepageMapStoreMode.ADD_POST;
                }}
            >
                <FlexRow gap={FlexGap.TINY_8} alignItems={AlignItems.CENTER}>
                    <Text fontSize={FontSize.M_24}>
                        Přidat příspěvek
                    </Text>
                    <Icon icon={IconType.ADD} width={25}/>
                </FlexRow>
            </Button>
        }
        <FlexColumn gap={FlexGap.SMALL_16} fullWidth>
            {store.posts?.length
                ? store.posts.map((post, i) => {
                    if (!post.author) {
                        return null;
                    }

                    return <PostComponent
                        post={post}
                        author={post.author}
                        onEditClick={(post) => {
                            store.postFormStore = new MapPostFormStore({
                                id: post.id,
                                pointId: post.pointId,
                                content: post.content,
                                editMode: true
                            }, fileService, notifyService, routerService)
                            store.mode = HomepageMapStoreMode.EDIT_POST;
                        }}
                        onDeleteClick={async (post) => {
                            await removePostAction(post.id);
                            store.posts = store.posts?.filter(x => x.id !== post.id) || []
                        }}
                        key={i}
                    />;
                })
                : <Text fontSize={FontSize.M_24}>
                    Zatím sem nikdo nic neposlal... můžeš být první ;)
                </Text>
            }
        </FlexColumn>
    </FlexColumn>
})