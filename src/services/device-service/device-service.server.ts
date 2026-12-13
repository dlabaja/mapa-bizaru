import {DeviceService} from "@/services/device-service/device-service.abstract";

export class DeviceServiceServer extends DeviceService {
    get isMobileResolution() {
        return false;
    }

    get isDesktopResolution() {
        return false;
    }
}