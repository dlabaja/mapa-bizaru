import baseStyles from "./text-base.module.scss"
import styles from "./small.module.scss"
import {ITextBaseProps} from "@/components/text/text-base";
import {cn} from "@/utils/style-utils";

interface Props extends ITextBaseProps {
    text: string
}

export function Small(props: Props) {
    const {text} = props;
    
    return <small className={cn(styles.small, baseStyles.textBase)}>
        {text}
    </small>
}