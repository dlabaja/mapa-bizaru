import {observer} from "mobx-react-lite";
import {ReactNode, useEffect, useRef} from "react";
import styles from "./modal.module.scss"
import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import {Heading} from "@/components/text/heading";
import {usePathname, useSearchParams} from "next/navigation";

interface Props {
    id: string
    title: string
    children: ReactNode
}

export const Modal = observer((props: Props) => {
    const {id, title, children} = props;
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const ref = useRef<HTMLDialogElement|null>(null);

    // závislost na nextu, ale to nevidím jako moc velkej problém
    useEffect(() => {
        ref.current?.close();
    }, [pathname, searchParams]);

    return <dialog id={id} className={styles.modal} ref={ref}>
        <div className={styles.header}>
            <div className={styles.sentinel}/>
            <Heading level={2} text={title}/>
            <button commandfor={id} command={"close"} className={styles.button}>
                <Text fontSize={FontSize.S_18}>✕</Text>
            </button>
        </div>
        {children}
    </dialog>
})