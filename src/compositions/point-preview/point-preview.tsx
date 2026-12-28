import {observer} from "mobx-react-lite";
import {Point} from "@/models/point";
import {FlexColumn} from "@/components/flex/flex-column";
import {Text} from "@/components/text/text";
import {FontSize, TextAlign} from "@/enums/text";
import styles from "./point-preview.module.scss";
import {AlignItems, FlexGap} from "@/enums/flex";

interface Props {
    point: Point
}

export const PointPreview = observer((props: Props) => {
    const {point} = props;

    return <FlexColumn gap={FlexGap.SMALLEST_4} alignItems={AlignItems.CENTER}>
        <img
            src={point.previewImg?.src} alt={"point-preview"}
            className={styles.img}
        />
        <Text fontSize={FontSize.M_24} textAlign={TextAlign.CENTER}>
            {point.name}
        </Text>
    </FlexColumn>
})