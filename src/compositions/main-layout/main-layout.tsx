import {ReactNode} from "react";
import styles from "./main-layout.module.scss";

interface Props {
    children: ReactNode
}

export function MainLayout(props: Props) {
    const {children} = props;

    return <div className={styles.container}>
        {children}
    </div>
}