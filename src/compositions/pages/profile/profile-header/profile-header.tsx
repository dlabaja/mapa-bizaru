import {observer} from "mobx-react-lite";
import {ProfileStore} from "@/compositions-pages/profile/profile-store";
import {ProfileAvatar} from "@/compositions/pages/profile/profile-avatar/profile-avatar";
import {ProfileBackground} from "@/compositions/pages/profile/profile-background/profile-background";
import styles from "./profile-header.module.scss";
import {Text} from "@/components/text/text";
import {FontSize, FontWeight, TextAlign} from "@/enums/text";
import {BreakpointSwitch} from "@/components/breakpoint-switch/breakpoint-switch";
import {DeviceWidth} from "@/enums/device-width";
import {ToggleableTextBox} from "@/components/input/toggleable-text-box/toggleable-text-box";
import {FlexRow} from "@/components/flex/flex-row";
import {AlignItems, FlexGap} from "@/enums/flex";
import {ButtonType} from "@/enums/button-type";
import {ButtonCommand} from "@/enums/button-command";
import {Icon} from "@/components/icon/icon";
import {IconType} from "@/enums/icon-type";
import {Button} from "@/components/button/button";
import {ConfirmDialog} from "@/components/modal/confirm-dialog";
import {useService} from "@/hooks/container-hooks";
import {removeAccountAction} from "@/actions/public/user-actions";
import {useSession} from "@/hooks/user-hooks";

interface Props {
    store: ProfileStore
}

export const ProfileHeader = observer((props: Props) => {
    const {store} = props;
    const routerService = useService("routerService");
    const userService = useService("userService");
    const session = useSession();
    const modalId = "delete-account";

    const text = (fontSizeUsername: FontSize, fontSizeSubtitle: FontSize, align: TextAlign) => {
        return <div className={styles.avatarContent}>
            <FlexRow alignItems={AlignItems.CENTER} style={{width: "fit-content"}}>
                <Text
                    fontSize={fontSizeUsername}
                    fontWeight={FontWeight.SEMIBOLD}
                >
                    @
                </Text>
                {(session.user && store.canEdit(session.user))
                    ? <FlexRow gap={FlexGap.TINY_8}>
                        <ToggleableTextBox
                            fontSize={fontSizeUsername}
                            fontWeight={FontWeight.SEMIBOLD}
                            displayedText={store.user.username}
                            onConfirm={async (value) => {
                                if (!session.user) {
                                    return;
                                }
                                await store.changeUsername(session.user, value);
                            }}
                            height={40}
                        />
                        <Button
                            type={ButtonType.ICON}
                            command={ButtonCommand.OpenModal}
                            modalId={modalId}
                        >
                            <Icon icon={IconType.REMOVE} width={28}/>
                        </Button>
                    </FlexRow>
                    : <Text
                        fontSize={fontSizeUsername}
                        fontWeight={FontWeight.SEMIBOLD}
                    >
                        {store.user.username}
                    </Text>
                }
            </FlexRow>
            <Text fontSize={fontSizeSubtitle} textAlign={align}>
                {store.user.pointVisited?.length || 0} navštívených bizárů
            </Text>
        </div>
    }

    return <div className={styles.root}>
        <div className={styles.container}>
            <ConfirmDialog
                id={modalId}
                title={"Smazat účet?"}
                text={"Opravdu chceš tento účet smazat? Jakože doopravdy smazat, zůstanou jenom bizáry co jsi vytvořil/a..."}
                onConfirm={async () => {
                    if (!session.user) {
                        return
                    }

                    try {
                        await removeAccountAction(session.user.id);
                        await userService.signOut();
                        routerService.redirect("/");
                    } catch (e) {
                        console.error(e)
                    }
                }}
            />
            <ProfileBackground store={store}/>
            <BreakpointSwitch
                breakpoint={DeviceWidth.TABLET}
                moreThan={
                    <div className={styles.avatar}>
                        <ProfileAvatar store={store}/>
                        {text(FontSize.XL_40, FontSize.M_24, TextAlign.START)}
                    </div>
                }
                lessThan={
                    <div className={styles.avatarTablet}>
                        <ProfileAvatar store={store}/>
                        {text(FontSize.L_32, FontSize.S_18, TextAlign.CENTER)}
                    </div>
                }
            />
        </div>
    </div>
})