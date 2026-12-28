import {observer} from "mobx-react-lite";
import {Point} from "@/models/point";
import {FlexGap, JustifyContent} from "@/enums/flex";
import {Heading} from "@/components/text/heading";
import {FlexRow} from "@/components/flex/flex-row";
import {FlexColumn} from "@/components/flex/flex-column";
import {PointPreview} from "@/compositions/point-preview/point-preview";

interface Props {
    title: string
    points: Point[]
}

export const ProfilePoints = observer((props: Props) => {
    const {title, points} = props;
    
    return <FlexColumn gap={FlexGap.TINY_8}>
        <Heading text={title} level={2}/>
        <FlexRow gap={FlexGap.SMALL_16} justifyContent={JustifyContent.FLEX_START} style={{overflow: "scroll"}}>
            {points.map(point =>
                <PointPreview point={point} key={point.id} />
            )}
        </FlexRow>
    </FlexColumn>
})