import {observer} from "mobx-react-lite";
import {FlexRow} from "@/components/flex/flex-row";
import {MapPointStore} from "@/compositions/pages/homepage/map-point-info/map-point-store";
import {Point} from "@/models/point";
import {ConfirmDialog} from "@/components/modal/confirm-dialog";
import {Button} from "@/components/button/button";
import {Icon} from "@/components/icon/icon";
import {IconType} from "@/enums/icon-type";
import {FontSize} from "@/enums/text";
import {AlignItems, FlexGap, JustifyContent} from "@/enums/flex";
import {ButtonType} from "@/enums/button-type";
import {User} from "@/models/user";
import {ButtonCommand} from "@/enums/button-command";
import {Text} from "@/components/text/text";

interface Props {
    user: User
    store: MapPointStore
    onEditPointClick: (point: Point) => void
    onDeletePointClick: (point: Point) => void
}

export const MapPointInfoButtons = observer((props: Props) => {
    const {store, onEditPointClick, onDeletePointClick, user} = props;
    const modalId = `delete-point-${store.point.id}`;

    return <FlexRow gap={FlexGap.TINY_8} justifyContent={JustifyContent.SPACE_BETWEEN} fullWidth>
        <ConfirmDialog
            id={modalId}
            title={"Smazat bod?"}
            text={"Opravdu chceš tento bizár smazat?"}
            onConfirm={() => onDeletePointClick(store.point)}
        />
        <FlexRow gap={FlexGap.TINY_8}>
            {store.showSocialButtons && <>
                <Button
                    onClick={async () => store.toggleVisit()}
                    type={ButtonType.ICON}
                    disabled={store.visitDisabled}
                >
                    <FlexRow gap={FlexGap.SMALLEST_4} alignItems={AlignItems.CENTER}>
                        <Icon 
                            icon={store.visited ? IconType.VISITED : IconType.NOT_VISITED}
                            width={25}
                        />
                        <Text fontSize={FontSize.S_18}>
                            {store.visited ? "Navštíveno" : "Nenavštíveno"}
                        </Text>
                    </FlexRow>
                </Button>
                <Button
                    onClick={async () => store.toggleLike()}
                    type={ButtonType.ICON}
                    disabled={store.likeDisabled}
                >
                    <Icon 
                        icon={store.liked ? IconType.HEART_FILLED : IconType.HEART} 
                        width={25}
                    />
                </Button>
            </>}
        </FlexRow>
        <FlexRow gap={FlexGap.TINY_8}>
            <Button
                onClick={() => onEditPointClick(store.point)}
                type={ButtonType.ICON}
            >
                <Icon icon={IconType.EDIT} width={25}/>
            </Button>
            {user.admin &&
                <Button
                    type={ButtonType.ICON}
                    command={ButtonCommand.OpenModal}
                    modalId={modalId}
                >
                    <Icon icon={IconType.REMOVE} width={25}/>
                </Button>
            }
        </FlexRow>
    </FlexRow>
})