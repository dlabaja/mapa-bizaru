import {LineHeight, TextColor} from "@/enums/text";
import styles from "./heading.module.scss"
import {cn} from "@/utils/style-utils";
import {getTextAlign, getTextColor, ITextBaseProps} from "@/components/text/text-base";
import baseStyles from "@/components/text/text-base.module.scss";

interface Props extends ITextBaseProps {
    text: string
    level: 1 | 2 | 3 | 4 | 5 | 6
}

export function Heading(props: Props) {
    const {textAlign, text, level, textAlignMobile, textColor, noWrap, ellipsis, lineHeight} = props;
    const Tag: any = `h${level}`;

    return <Tag
        className={cn(
            styles.heading,
            textAlign && getTextAlign(textAlign, false),
            textAlignMobile && getTextAlign(textAlignMobile, true),
            noWrap && baseStyles.noWrap,
            ellipsis && baseStyles.ellipsis,
            getTextColor(textColor ?? TextColor.DEFAULT)
        )}
        style={{
            lineHeight: lineHeight ?? LineHeight.NORMAL
        }}>
        {text}
    </Tag>
}
