import {observer} from "mobx-react-lite";
import {Avatar} from "@/compositions/avatar/avatar";
import {ProfileStore} from "@/compositions-pages/profile/profile-store";
import styles from "./profile-avatar.module.scss";
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {Icon} from "@/components/icon/icon";
import {IconType} from "@/enums/icon-type";
import {useSession} from "@/hooks/user-hooks";

interface Props {
    store: ProfileStore
}

export const ProfileAvatar = observer((props: Props) => {
    const {store} = props;
    const {user} = useSession();

    return <div className={styles.container}>
        <Avatar src={store.user.avatarUrl} radius={180}/>
        {user?.id == store.user.id &&
            <div className={styles.icons}>
                <Button onClick={() => {
                }} type={ButtonType.ICON}>
                    <Icon icon={IconType.EDIT} width={20} height={20}/>
                </Button>
            </div>
        }
    </div>
})