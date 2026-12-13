import { createContainer} from 'awilix';
import {DeviceService} from "@/services/device-service/device-service.abstract";

export type AppContainer = ReturnType<typeof createAppContainer>;

export interface AppCradle {
    deviceService: DeviceService
}

export function createAppContainer() {
    const container = createContainer<AppCradle>({
        injectionMode: "CLASSIC",
    });

    registerBase(container)

    return container;
}

export function registerBase(container: AppContainer) {
    
}