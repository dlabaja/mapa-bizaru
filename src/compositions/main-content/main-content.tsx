import {ReactNode} from "react";
import styles from "./main-content.module.scss";

interface Props {
    children: ReactNode
}

export function MainContent(props: Props) {
    const {children} = props;

    return <main className={styles.container}>
        {children}
    </main>
}