import {DeviceWidth} from "@/enums/device-width";
import {DeviceService} from "@/services/device-service/device-service.abstract";

export class DeviceServiceClient extends DeviceService {
    get isMobileResolution() {
        return window.innerWidth <= DeviceWidth.MOBILE;
    }

    get isDesktopResolution() {
        return window.innerWidth >= DeviceWidth.DESKTOP;
    }
}