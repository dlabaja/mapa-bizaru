import {ReactNode, RefObject} from "react";
import styles from "./popover.module.scss";

interface Props {
    children: ReactNode
    ref: RefObject<HTMLDivElement|null>
}

export const Popover = (props: Props) => {
    const {children, ref} = props;
    
    return <div
        popover={"auto"}
        className={styles.popover}
        ref={ref}
    >
        {children}
    </div>
}