import {ListType} from "@/enums/list";
import {ReactNode} from "react";
import styles from "./list.module.scss"

interface Props {
    type: ListType
    items: ReactNode[]
}

export function List(props: Props) {
    const {type, items} = props;

    const Elem = type;

    return <Elem className={styles.list}>
        {items.map((x, i) => <li key={i}>{x}</li>)}
    </Elem>
}