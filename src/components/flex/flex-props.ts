import {CSSProperties, ReactNode} from "react";
import {AlignItems, FlexGap, ElementType, JustifyContent} from "@/enums/flex";

export interface IFlexProps {
    alignItems?: AlignItems
    mobileAlignItems?: AlignItems
    justifyContent?: JustifyContent
    mobileJustifyContent?: JustifyContent
    grow?: boolean
    fullWidth?: boolean
    style?: CSSProperties
    element?: ElementType
    children: ReactNode
}

export interface IFlexLayoutProps extends IFlexProps {
    gap?: FlexGap
    mobileGap?: FlexGap
    responsive?: boolean
    wrap?: boolean
}