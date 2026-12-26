import styles from "./flex.module.scss"
import {IFlexLayoutProps} from "@/components/flex/flex-props";
import {AlignItems, ElementType, FlexGap, JustifyContent} from "@/enums/flex";
import {cn} from "@/utils/style-utils";

interface Props extends IFlexLayoutProps {
    isRow: boolean
}

export function Flex(props: Props) {
    const {
        isRow, gap, mobileGap,
        alignItems = AlignItems.FLEX_START, mobileAlignItems,
        justifyContent = JustifyContent.CENTER, mobileJustifyContent,
        wrap, grow, responsive, fullWidth, style, children, element
    } = props;

    const getGap = (val: FlexGap, isMobile: boolean): string => {
        const prefix = isMobile ? 'mobile-gap-' : 'gap-';

        switch (val) {
            case FlexGap.SMALLEST_4:
                return styles[`${prefix}4`];
            case FlexGap.TINY_8:
                return styles[`${prefix}8`];
            case FlexGap.SMALL_16:
                return styles[`${prefix}16`];
            case FlexGap.MEDIUM_24:
                return styles[`${prefix}24`];
            case FlexGap.LARGE_32:
                return styles[`${prefix}32`];
            case FlexGap.BIG_40:
                return styles[`${prefix}40`];
            case FlexGap.BIG_48:
                return styles[`${prefix}48`];
            case FlexGap.BIG_56:
                return styles[`${prefix}56`];
            case FlexGap.EXTRA_BIG_64:
                return styles[`${prefix}64`];
        }
    };

    const getAlignItems = (val: AlignItems, isMobile: boolean): string => {
        const prefix = isMobile ? 'mobile-align-' : 'align-';

        switch (val) {
            case AlignItems.CENTER:
                return styles[`${prefix}center`];
            case AlignItems.FLEX_START:
                return styles[`${prefix}flex-start`];
            case AlignItems.FLEX_END:
                return styles[`${prefix}flex-end`];
        }
    };

    const getJustifyContent = (val: JustifyContent, isMobile: boolean): string => {
        const prefix = isMobile ? 'mobile-justify-' : 'justify-';

        switch (val) {
            case JustifyContent.CENTER:
                return styles[`${prefix}center`];
            case JustifyContent.FLEX_START:
                return styles[`${prefix}flex-start`];
            case JustifyContent.FLEX_END:
                return styles[`${prefix}flex-end`];
            case JustifyContent.SPACE_AROUND:
                return styles[`${prefix}space-around`];
            case JustifyContent.SPACE_BETWEEN:
                return styles[`${prefix}space-between`];
            case JustifyContent.STRETCH:
                return styles[`${prefix}stretch`];
        }
    };
    
    const Elem = (element || ElementType.DIV);

    // @ts-ignore
    return <Elem className={cn(
        styles.flex,
        isRow && styles.row,
        gap && getGap(gap, false),
        mobileGap && getGap(mobileGap, true),
        alignItems && getAlignItems(alignItems, false),
        mobileAlignItems && getAlignItems(mobileAlignItems, true),
        justifyContent && getJustifyContent(justifyContent, false),
        mobileJustifyContent && getJustifyContent(mobileJustifyContent, true),
        wrap && styles.wrap,
        grow && styles.grow,
        responsive && styles.responsive,
        fullWidth && styles.fullWidth
    )}
                style={style}>
        {children}
    </Elem>
}