import {observer} from "mobx-react-lite";
import {Heading} from "@/components/text/heading";
import {Point} from "@/models/point";
import {FlexRow} from "@/components/flex/flex-row";
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {Icon} from "@/components/icon/icon";
import {IconType} from "@/enums/icon-type";
import {AlignItems, FlexGap, JustifyContent} from "@/enums/flex";
import {useSession} from "@/hooks/user-hooks";
import {FlexColumn} from "@/components/flex/flex-column";
import styles from "./map-point-info.module.scss";
import {ConfirmDialog} from "@/components/modal/confirm-dialog";
import {ButtonCommand} from "@/enums/button-command";

interface Props {
    point: Point
    htmlMarkdown: string | null
    onEditPointClick: (point: Point) => void
    onDeletePointClick: (point: Point) => void
}

export const MapPointInfo = observer((props: Props) => {
    const {point, htmlMarkdown, onEditPointClick, onDeletePointClick} = props;
    const {user} = useSession();
    const modalId = "delete-point";

    return <FlexColumn gap={FlexGap.SMALLEST_4}>
        <ConfirmDialog 
            id={modalId} 
            title={"Smazat bod?"}
            text={"Opravdu chceš tento bizár smazat?"}
            onConfirm={() => onDeletePointClick(point)}
        />
        {point.infoImg && <img src={point.infoImg.src} className={styles.img}/>}
        <FlexRow justifyContent={JustifyContent.SPACE_BETWEEN} alignItems={AlignItems.CENTER} fullWidth>
            <Heading text={point.name} level={1}/>
            {user &&
                <FlexRow gap={FlexGap.TINY_8}>
                    <Button
                        onClick={() => onEditPointClick(point)}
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
            }
        </FlexRow>
        <div dangerouslySetInnerHTML={{__html: htmlMarkdown || ""}}/>
    </FlexColumn>
})