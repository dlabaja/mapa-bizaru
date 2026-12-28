import {LineHeight, TextAlign, TextColor} from "@/enums/text";
import styles from "./text-base.module.scss"

export interface ITextBaseProps {
    textColor?: TextColor
    textAlign?: TextAlign
    textAlignMobile?: TextAlign
    lineHeight?: LineHeight
    ellipsis?: boolean
    noWrap?: boolean
}

export const getTextAlign = (textAlign: TextAlign, isMobile: boolean) => {
    const prefix = isMobile ? "mobile-" : "";

    switch (textAlign) {
        case TextAlign.START:
            return styles[`${prefix}align-start`]
        case TextAlign.CENTER:
            return styles[`${prefix}align-center`]
        case TextAlign.END:
            return styles[`${prefix}align-end`]
    }
}

export const getTextColor = (color: TextColor) => {
    switch (color) {
        case TextColor.DEFAULT:
            return styles.colorDefault;
        case TextColor.WHITE:
            return styles.colorWhite;
        case TextColor.RED:
            return styles.colorRed;
    }
}