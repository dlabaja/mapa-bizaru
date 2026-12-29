import {observer} from "mobx-react-lite";
import {ProfileStore} from "@/compositions-pages/profile/profile-store";
import styles from "./profile-background.module.scss"
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {Icon} from "@/components/icon/icon";
import {IconType} from "@/enums/icon-type";
import {useService} from "@/hooks/container-hooks";
import {useSession} from "@/hooks/user-hooks";
import {Image} from "@/components/image/image";

interface Props {
    store: ProfileStore
}

export const ProfileBackground = observer((props: Props) => {
    const {store} = props;
    const fileService = useService("fileService");
    const session = useSession();

    return <div className={styles.container}>
        <Image src={store.user.backgroundUrl} alt={"background"} width={800} height={200}/>
        {session.user && store.canEdit(session.user) &&
            <div className={styles.icons}>
                <Button
                    onClick={() => {}}
                    fileOpener
                    acceptString={fileService.imageAcceptString}
                    onFileChoose={async (file) => {
                        if (!session.user) {
                            return;
                        }
                        await store.changeBackground(session.user, file, fileService);
                    }}
                    type={ButtonType.ICON}>
                    <Icon icon={IconType.EDIT} width={20} height={20}/>
                </Button>
            </div>
        }
    </div>
})