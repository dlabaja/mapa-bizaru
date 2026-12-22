import {observer} from "mobx-react-lite";
import {ProfileStore} from "@/compositions-pages/profile/profile-store";
import styles from "./profile-background.module.scss"
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {Icon} from "@/components/icon/icon";
import {IconType} from "@/enums/icon-type";
import {useService} from "@/hooks/container-hooks";

interface Props {
    store: ProfileStore
}

export const ProfileBackground = observer((props: Props) => {
    const {store} = props;
    const fileService = useService("fileService");

    return <div className={styles.container}>
        <img src={store.user.backgroundUrl} alt={"background"} className={styles.background}/>
        {store.canEdit &&
            <div className={styles.icons}>
                <Button
                    onClick={() => {}}
                    fileOpener
                    acceptString={fileService.imageAcceptString}
                    onFileChoose={async (file) => await store.changeBackground(file, fileService)}
                    type={ButtonType.ICON}>
                    <Icon icon={IconType.EDIT} width={20} height={20}/>
                </Button>
            </div>
        }
    </div>
})