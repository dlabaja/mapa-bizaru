import baseStyles from "./text-base.module.scss"
import styles from "./small.module.scss"
import {getTextColor, ITextBaseProps} from "@/components/text/text-base";
import {cn} from "@/utils/style-utils";
import {TextColor} from "@/enums/text";

interface Props extends ITextBaseProps {
    text: string
}

export function Small(props: Props) {
    const {text, textColor} = props;
    
    return <small 
        className={cn(
            styles.small, 
            baseStyles.textBase,
            getTextColor(textColor ?? TextColor.DEFAULT)
        )}
    >
        {text}
    </small>
}