import { createContainer} from 'awilix';
import {DeviceService} from "@/services/device-service/device-service.abstract";
import {DatabaseService} from "@/services/database-service";

export type AppContainer = ReturnType<typeof createAppContainer>;

export interface AppServices {
    deviceService: DeviceService,
    databaseService: DatabaseService
}

export function createAppContainer() {
    const container = createContainer<AppServices>({
        injectionMode: "PROXY", // kontejner = jeden parametr
        strict: true
    });

    registerBase(container)

    return container;
}

export function registerBase(container: AppContainer) {
    
}