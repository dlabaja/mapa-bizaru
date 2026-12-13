import {useContainer} from "@/hooks/di-hooks";

export function useIsDesktop() {
    const container = useContainer()
    return container.cradle.deviceService.isDesktopResolution
}
export function useIsMobile() {
    const container = useContainer()
    return container.cradle.deviceService.isMobileResolution
}
