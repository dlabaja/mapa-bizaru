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
import {ConfirmDialog} from "@/components/modal/confirm-dialog";
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {Icon} from "@/components/icon/icon";
import {IconType} from "@/enums/icon-type";
import {ButtonCommand} from "@/enums/button-command";
import {useSession} from "@/hooks/user-hooks";
import {User} from "@/models/user";

interface Props {
    post: Post
    author: User
    onEditClick?: (post: Post) => void
    onDeleteClick?: (post: Post) => void
}

export const PostComponent = observer((props: Props) => {
    const {post, onDeleteClick, onEditClick, author} = props;
    const routerService = useService("routerService");
    const {user} = useSession();
    const modalId = `delete-post-${post.id}`;

    return <div className={styles.container}>
        <ConfirmDialog
            id={modalId}
            title={"Smazat příspěvek?"}
            text={"Opravdu chceš tento příspěvek smazat?"}
            onConfirm={() => onDeleteClick && onDeleteClick(post)}
        />
        <FlexRow gap={FlexGap.TINY_8} alignItems={AlignItems.CENTER} justifyContent={JustifyContent.SPACE_BETWEEN}
                 fullWidth>
            <Link route={routerService.profilePath(author.username)}>
                <FlexRow gap={FlexGap.TINY_8} alignItems={AlignItems.CENTER}>
                    <Avatar src={author?.avatarUrl} radius={40}/>
                    <Text fontSize={FontSize.M_24}>
                        {author.username}
                    </Text>
                </FlexRow>
            </Link>
            <FlexRow gap={FlexGap.TINY_8} alignItems={AlignItems.CENTER}>
                <Text fontSize={FontSize.XS_16}>
                    {formatDate(post.datePublished, "dd. MM. yyyy")}
                </Text>
                {(user?.id === author.id || user?.admin) &&
                    <FlexRow gap={FlexGap.SMALLEST_4}>
                        {onEditClick &&
                            <Button
                                onClick={() => onEditClick(post)}
                                type={ButtonType.ICON}
                            >
                                <Icon icon={IconType.EDIT} width={20}/>
                            </Button>
                        }
                        {onDeleteClick &&
                            <Button
                                type={ButtonType.ICON}
                                command={ButtonCommand.OpenModal}
                                modalId={modalId}
                            >
                                <Icon icon={IconType.REMOVE} width={20}/>
                            </Button>
                        }
                    </FlexRow>
                }
            </FlexRow>
        </FlexRow>
        <Text fontSize={FontSize.M_24}>
            {post.content}
        </Text>
        <Carousel
            media={post.media || []}
        />
    </div>
})