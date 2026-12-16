import {FontSize, FontWeight, LineHeight, TextColor} from "@/enums/text";
import baseStyles from "./text-base.module.scss"
import styles from "./text.module.scss"
import {cn} from "@/utils/style-utils";
import { CSSProperties } from "react";
import { ReactNode } from "react";
import {getTextAlign, getTextColor, ITextBaseProps} from "@/components/text/text-base";

interface Props extends ITextBaseProps {
    fontSize: FontSize
    fontWeight?: FontWeight
    lineHeight?: LineHeight
    style?: CSSProperties
    children: ReactNode
}

export function Text(props: Props) {
    const {fontWeight, fontSize, textAlign, children, textAlignMobile, style, lineHeight, textColor} = props;

    const getFontSize = (fontSize: FontSize) => {
        switch (fontSize) {
            case FontSize.SBASE_12:
                return styles.fontSizeSbase
            case FontSize.BASE_14:
                return styles.fontSizeBase
            case FontSize.XS_16:
                return styles.fontSizeXs
            case FontSize.S_18:
                return styles.fontSizeS
            case FontSize.M_24:
                return styles.fontSizeM
            case FontSize.ML_28:
                return styles.fontSizeMl
            case FontSize.L_32:
                return styles.fontSizeL
            case FontSize.XL_40:
                return styles.fontSizeXl
            case FontSize.XXL_48:
                return styles.fontSizeXxl
        }
    }
    
    console.log(styles, styles.textBase, getFontSize(fontSize))

    return <p
        className={cn(
            baseStyles.textBase,
            getFontSize(fontSize),
            textAlign && getTextAlign(textAlign, false),
            textAlignMobile && getTextAlign(textAlignMobile, true),
            getTextColor(textColor ?? TextColor.DEFAULT)
        )}
        style={{fontWeight: fontWeight, lineHeight: lineHeight ?? LineHeight.NORMAL, ...style}}>
        {children}
    </p>
}
