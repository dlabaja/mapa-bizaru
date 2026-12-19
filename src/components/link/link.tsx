import styles from "./link.module.scss"
import {ReactNode} from "react";
import LinkNext from "next/link"
import {Route} from "@/enums/route";

interface Props {
    route: Route | string
    children: ReactNode
}

export function Link(props: Props) {
    const {route, children} = props;

    return <LinkNext href={route} className={styles.link}>
        {children}
    </LinkNext>
}