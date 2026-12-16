import {Drawer} from "@/components/drawer/drawer";
import styles from "./map-drawer.module.scss";
import {Point} from "@/models/point";
import {Heading} from "@/components/text/heading";
import {Post} from "@/models/post";
import {observer} from "mobx-react-lite";

interface Props {
    open: boolean
    onToggle: () => void
    point: Point | null
    markdown: string | null
    posts: Post[] | null
}

interface PointInfoProps {
    point: Point
    markdown: string | null
}

export const MapDrawer = observer((props: Props) => {
    const {open, onToggle, point, markdown} = props;


    return <div className={styles.container}>
        <Drawer open={open} onToggle={onToggle}>
            {point ? <PointInfo point={point} markdown={markdown}/>
                : <div>nejdřív klikni na bod na mapě</div>}
        </Drawer>
    </div>
})

const PointInfo = observer((props: PointInfoProps) => {
    const {point, markdown} = props;
    console.log(markdown)

    return <div>
        <Heading text={point.name} level={1}/>
        <div dangerouslySetInnerHTML={{__html: markdown || ""}}></div>
    </div>
})