import {Route} from "@/router/route";
import styles from "./link.module.scss"
import {ReactNode} from "react";

interface Props {
    route: Route | string
    mail?: boolean
    children: ReactNode
}

export function Link(props: Props) {
    const {route, children, mail} = props;
    const href = mail ? `mailto:${route}` : route;

    return <a href={href} className={styles.link}>
        {children}
    </a>
}