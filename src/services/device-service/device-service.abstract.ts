export abstract class DeviceService {
    abstract get isMobileResolution(): boolean

    abstract get isDesktopResolution(): boolean
}