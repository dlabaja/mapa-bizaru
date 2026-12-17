import {Drawer} from "@/components/drawer/drawer";
import styles from "./map-drawer.module.scss";
import {Point} from "@/models/point";
import {Post} from "@/models/post";
import {observer} from "mobx-react-lite";
import {MapPointInfo} from "@/compositions/pages/homepage/map-point-info/map-point-info";
import {Tabs} from "@/components/tabs/tabs";
import {ReactNode, useState} from "react";
import {MapPosts} from "@/compositions/pages/homepage/map-posts/map-posts";

interface Props {
    open: boolean
    onToggle: () => void
    point: Point | null
    markdown: string | null
    posts: Post[] | null
}

export const MapDrawer = observer((props: Props) => {
    const {open, onToggle, point, markdown, posts} = props;
    const [tabIndex, setTabIndex] = useState<number>(0);

    function getTabContent(tabIndex: number) {
        if (!point) {
            return null;
        }
        
        switch (tabIndex) {
            case 0:
                return <MapPointInfo point={point} markdown={markdown} key={0}/>
            case 1:
                return <MapPosts posts={posts || []} key={1}/>
        }
    }
    
    return <div className={styles.container}>
        <Drawer open={open} onToggle={onToggle}>
            <Tabs
                titles={["Info", "Příspěvky"]}
                onChange={(i) => {
                    setTabIndex(i);
                }}
            />
            {point
                ? getTabContent(tabIndex)
                : <div>nejdřív klikni na bod na mapě</div>
            }
        </Drawer>
    </div>
})