import {observer} from "mobx-react-lite";
import {FlexRow} from "@/components/flex/flex-row";
import {ProfileStore} from "@/compositions-pages/profile/profile-store";
import {PostComponent} from "@/compositions/post/post";
import styles from "./profile-posts.module.scss";
import {FlexGap, JustifyContent} from "@/enums/flex";
import {FlexColumn} from "@/components/flex/flex-column";
import {Heading} from "@/components/text/heading";

interface Props {
    store: ProfileStore
}

export const ProfilePosts = observer((props: Props) => {
    const {store} = props;

    return <FlexColumn gap={FlexGap.TINY_8}>
        <Heading text={"Příspěvky"} level={2}/>
        <FlexRow gap={FlexGap.SMALL_16} justifyContent={JustifyContent.FLEX_START} style={{overflow: "scroll"}}>
            {store.user.posts?.map(post =>
                <div key={post.id} className={styles.post}>
                    <PostComponent post={post} author={store.user}/>
                </div>
            )}
        </FlexRow>
    </FlexColumn>
})