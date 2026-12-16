"use client"

import {AppContainer, createAppContainer} from "@/containers/app-container";
import {asClass, Lifetime} from "awilix";
import {DeviceServiceServer} from "@/services/device-service/device-service.server";

export function createSsrContainer() {
    const container = createAppContainer();
    registerSsr(container);

    return container;
}

function registerSsr(container: AppContainer) {
    container.register({
        deviceService: asClass(DeviceServiceServer, { lifetime: Lifetime.SCOPED }),
    });
}