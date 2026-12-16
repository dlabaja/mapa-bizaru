import {ReactNode} from "react";
import styles from "./drawer.module.scss"
import {cn} from "@/utils/style-utils";

interface Props {
    open: boolean
    onToggle: () => void
    children: ReactNode
}

export function Drawer(props: Props) {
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
}