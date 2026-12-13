import {asClass, Lifetime} from "awilix";
import {DeviceServiceServer} from "@/services/device-service/device-service.server";
import {AppContainer, createAppContainer} from "@/containers/app-container";
// import "server-only";

export function createServerContainer() {
    const container = createAppContainer();
    registerServer(container);

    return container;
}

function registerServer(container: AppContainer) {
    container.register({
        deviceService: asClass(DeviceServiceServer, { lifetime: Lifetime.SCOPED }),
    });
}