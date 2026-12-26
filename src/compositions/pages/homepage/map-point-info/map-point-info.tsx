import {observer} from "mobx-react-lite";
import {Heading} from "@/components/text/heading";
import {Point} from "@/models/point";
import {FlexRow} from "@/components/flex/flex-row";
import {Button} from "@/components/button/button";
import {ButtonType} from "@/enums/button-type";
import {Icon} from "@/components/icon/icon";
import {IconType} from "@/enums/icon-type";
import {AlignItems, JustifyContent} from "@/enums/flex";
import {useSession} from "@/hooks/user-hooks";

interface Props {
    point: Point
    htmlMarkdown: string | null
    onEditPointClick: () => void
}

export const MapPointInfo = observer((props: Props) => {
    const {point, htmlMarkdown, onEditPointClick} = props;
    const user = useSession();

    return <div>
        <FlexRow justifyContent={JustifyContent.SPACE_BETWEEN} alignItems={AlignItems.CENTER}>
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
    </div>
})