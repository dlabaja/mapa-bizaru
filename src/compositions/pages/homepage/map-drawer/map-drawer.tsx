import {Drawer} from "@/components/drawer/drawer";
import styles from "./map-drawer.module.scss";

interface Props {
    open: boolean
    onToggle: () => void
}

export function MapDrawer(props: Props) {
    const {open, onToggle} = props;

    return <div className={styles.container}>
        <Drawer open={open} onToggle={onToggle}>
            skibidi toilet or krýper
        </Drawer>
    </div>
}