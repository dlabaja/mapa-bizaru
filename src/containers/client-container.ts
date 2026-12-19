"use client"

import {AppContainer, BaseServices, createAppContainer} from "@/containers/app-container";
import {asClass, Lifetime} from "awilix";
import {DeviceServiceClient} from "@/services/device-service/device-service.client";
import {UserServiceClient} from "@/services/user-service/user-service.client";
import {ComponentParkService} from "@/services/component-park-service";
import type {DeviceService} from "@/services/device-service/device-service.abstract";

export interface ClientServices extends BaseServices {
    deviceService: DeviceService
    componentParkService: ComponentParkService
}

export function createClientContainer() {
    const container = createAppContainer();
    registerClient(container);

    return container;
}

function registerClient(container: AppContainer) {
    container.register({
        deviceService: asClass(DeviceServiceClient, { lifetime: Lifetime.SCOPED }),
        userService: asClass(UserServiceClient, { lifetime: Lifetime.SCOPED }),
        componentParkService: asClass(ComponentParkService, {lifetime: Lifetime.SINGLETON})
    });
}