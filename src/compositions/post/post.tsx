import {observer} from "mobx-react-lite";
import {Carousel} from "@/components/carousel/carousel";
import {Post} from "@/models/post";
import styles from "./post.module.scss";
import {FlexRow} from "@/components/flex/flex-row";
import {Avatar} from "@/compositions/avatar/avatar";
import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import {AlignItems, FlexGap, JustifyContent} from "@/enums/flex";
import {Link} from "@/components/link/link";
import {useService} from "@/hooks/container-hooks";
import {formatDate} from "date-fns";

interface Props {
    post: Post
}

export const PostComponent = observer((props: Props) => {
    const {post} = props;
    const routerService = useService("routerService");

    if (!post.author) {
        return null;
    }

    return <div className={styles.container}>
        <FlexRow gap={FlexGap.TINY_8} alignItems={AlignItems.CENTER} justifyContent={JustifyContent.SPACE_BETWEEN} fullWidth>
            <Link route={routerService.profilePath(post.author.username)}>
                <FlexRow gap={FlexGap.TINY_8} alignItems={AlignItems.CENTER}>
                    <Avatar src={post.author?.avatarUrl} radius={40}/>
                    <Text fontSize={FontSize.M_24}>
                        {post.author.username}
                    </Text>
                </FlexRow>
            </Link>
            <Text fontSize={FontSize.XS_16}>
                {formatDate(post.datePublished, "dd. MM. yyyy")}
            </Text>
        </FlexRow>
        <Text fontSize={FontSize.M_24}>
            {post.content}
        </Text>
        <Carousel
            media={post.media || []}
        />
    </div>
})