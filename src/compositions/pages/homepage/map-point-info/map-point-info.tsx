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

interface Props {
    point: Point
    htmlMarkdown: string | null
    onEditPointClick: () => void
}

export const MapPointInfo = observer((props: Props) => {
    const {point, htmlMarkdown, onEditPointClick} = props;
    const user = useSession();

    return <FlexColumn gap={FlexGap.SMALLEST_4}>
        {point.infoImg && <img src={point.infoImg.src} className={styles.img}/>}
        <FlexRow justifyContent={JustifyContent.SPACE_BETWEEN} alignItems={AlignItems.CENTER} fullWidth>
            <Heading text={point.name} level={1}/>
            {user.user &&
                <Button
                    onClick={() => onEditPointClick()}
                    type={ButtonType.ICON}
                >
                    <Icon icon={IconType.EDIT} width={25}/>
                </Button>
            }
        </FlexRow>
        <div dangerouslySetInnerHTML={{__html: htmlMarkdown || ""}}/>
    </FlexColumn>
})