import {createContainer} from 'awilix';
import type {DeviceService} from "@/services/device-service/device-service.abstract";
import type {DatabaseService} from "@/services/database-service";
import type {MarkdownService} from "@/services/markdown-service";
import type {UserService} from "@/services/user-service/user-service.abstract";
import type {ComponentParkService} from "@/services/component-park-service";

export type AppContainer = ReturnType<typeof createAppContainer>;

export interface AppServices {
    deviceService: DeviceService
    databaseService: DatabaseService
    markdownService: MarkdownService
    userService: UserService
    componentParkService: ComponentParkService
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