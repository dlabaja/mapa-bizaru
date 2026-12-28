import baseStyles from "./text-base.module.scss"
import styles from "./small.module.scss"
import {getTextColor, ITextBaseProps} from "@/components/text/text-base";
import {cn} from "@/utils/style-utils";
import {LineHeight, TextColor} from "@/enums/text";

interface Props extends ITextBaseProps {
    text: string
}

export function Small(props: Props) {
    const {text, textColor, ellipsis, lineHeight} = props;
    
    return <small 
        className={cn(
            styles.small, 
            baseStyles.textBase,
            ellipsis && baseStyles.ellipsis,
            getTextColor(textColor ?? TextColor.DEFAULT)
        )}
        style={{
            lineHeight: lineHeight ?? LineHeight.NORMAL
        }}
    >
        {text}
    </small>
}