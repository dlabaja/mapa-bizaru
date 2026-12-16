import {ReactNode} from "react";
import styles from "./drawer.module.scss"
import {cn} from "@/utils/style-utils";
import {observer} from "mobx-react-lite";

interface Props {
    open: boolean
    onToggle: () => void
    children: ReactNode
}

export const Drawer = observer((props: Props) => {
    const {open, onToggle, children} = props;
    
    return <div className={cn(styles.container, !open && styles.hidden)}>
        <div className={styles.buttonContainer}>
            <button onClick={onToggle} className={styles.button}>
                {open ? <>&rsaquo;</> : <>&lsaquo;</>}
            </button>
        </div>
        <div className={cn(styles.content)}>
            {children}
        </div>
    </div>
})