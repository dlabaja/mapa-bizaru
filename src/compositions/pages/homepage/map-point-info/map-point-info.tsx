import {observer} from "mobx-react-lite";
import {Heading} from "@/components/text/heading";
import {Point} from "@/models/point";
import {FlexGap} from "@/enums/flex";
import {useSession} from "@/hooks/user-hooks";
import {FlexColumn} from "@/components/flex/flex-column";
import styles from "./map-point-info.module.scss";
import {MapPointStore} from "@/compositions/pages/homepage/map-point-info/map-point-store";
import {MapPointInfoButtons} from "@/compositions/pages/homepage/map-point-info/map-point-info-buttons";
import {Image} from "@/components/image/image";

interface Props {
    store: MapPointStore
    htmlMarkdown: string | null
    onEditPointClick: (point: Point) => void
    onDeletePointClick: (point: Point) => void
}

export const MapPointInfo = observer((props: Props) => {
    const {store, htmlMarkdown} = props;
    const {user} = useSession();

    return <FlexColumn gap={FlexGap.SMALL_16}>
        {store.point.infoImg && <div className={styles.img}>
            <Image src={store.point.infoImg.src} alt={store.point.name} height={200} width={600}/>
        </div>}
        {user && <MapPointInfoButtons {...props} user={user} />}
        <FlexColumn gap={FlexGap.SMALLEST_4}>
            <Heading text={store.point.name} level={1} lineHeight={1} ellipsis/>
            <div dangerouslySetInnerHTML={{__html: htmlMarkdown || ""}}/>
        </FlexColumn>
    </FlexColumn>
})