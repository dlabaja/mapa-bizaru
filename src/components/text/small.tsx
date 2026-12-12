import styles from "./small.module.scss"
import {ITextBaseProps} from "@/components/text/text-base";

interface Props extends ITextBaseProps {
    text: string
}

export function Small(props: Props) {
    const {text} = props;
    
    return <small className={styles.small}>
        {text}
    </small>
}