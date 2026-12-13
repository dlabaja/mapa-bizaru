import {useService} from "@/hooks/container-hooks";

export function useIsDesktop() {
    const deviceService = useService("deviceService")
    return deviceService.isDesktopResolution
}
export function useIsMobile() {
    const deviceService = useService("deviceService")
    return deviceService.isMobileResolution
}
