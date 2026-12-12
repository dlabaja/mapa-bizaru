import {DeviceWidth} from "@/enums/device-width";

export function useIsDesktop() {
    return window.innerWidth >= DeviceWidth.DESKTOP 
}
export function useIsMobile() {
    return window.innerWidth <= DeviceWidth.MOBILE
}
