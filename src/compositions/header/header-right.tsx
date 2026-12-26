import {observer} from "mobx-react-lite";
import {useSession} from "@/hooks/user-hooks";
import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import {ButtonType} from "@/enums/button-type";
import {Button} from "@/components/button/button";
import {useService} from "@/hooks/container-hooks";
import {LoginModal} from "@/compositions/login-modal/login-modal";
import {Avatar} from "@/compositions/avatar/avatar";
import {useIsClient} from "@/hooks/is-client";
import {Link} from "@/components/link/link";
import {Icon} from "@/components/icon/icon";
import {IconType} from "@/enums/icon-type";
import {FlexRow} from "@/components/flex/flex-row";
import {AlignItems, FlexGap, JustifyContent} from "@/enums/flex";
import {NotificationType} from "@/enums/notification-type";
import {ButtonCommand} from "@/enums/button-command";

export const HeaderRight = observer(() => {
    const userService = useService("userService");
    const routerService = useService("routerService");
    const notifyService = useService("notifyService");
    const {user, isPending} = useSession();
    const isClient = useIsClient();
    const modalId = "login-modal";

    if (!isClient || isPending) {
        return <div/>
    }

    if (user) {
        return <FlexRow gap={FlexGap.SMALL_16} alignItems={AlignItems.CENTER} justifyContent={JustifyContent.FLEX_END}>
            <Button
                type={ButtonType.TRANSPARENT}
                onClick={async () => {
                    notifyService.notify(NotificationType.ADD_POINT, {message: "", data: null})
                }}
            >
                <Icon icon={IconType.ADD} width={35}/>
            </Button>
            <Link route={routerService.profilePath(user.username)}>
                <Avatar src={user.avatarUrl} radius={40}/>
            </Link>
            <Button
                type={ButtonType.TRANSPARENT}
                onClick={async () => {
                    await userService.signOut();
                }}
            >
                <Icon icon={IconType.LOGOUT} width={35}/>
            </Button>
        </FlexRow>
    }

    return <FlexRow gap={FlexGap.SMALL_16} alignItems={AlignItems.CENTER} justifyContent={JustifyContent.FLEX_END}>
        <Button
            type={ButtonType.TRANSPARENT}
            onClick={() => {}}
            command={ButtonCommand.OpenModal}
            modalId={modalId}
        >
            <Text fontSize={FontSize.M_24}>
                Přihlásit se
            </Text>
        </Button>
        <LoginModal id={modalId}/>
    </FlexRow>
})