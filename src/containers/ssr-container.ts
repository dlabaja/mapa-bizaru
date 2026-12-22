"use client"

import {AppContainer, createAppContainer} from "@/containers/app-container";
import {asClass, Lifetime} from "awilix";
import {DeviceServiceServer} from "@/services/device-service/device-service.server";
import {UserServiceClient} from "@/services/user-service/user-service.client";
import {ComponentParkService} from "@/services/component-park-service";
import {RouterServiceServer} from "@/services/router-service/router-service.server";
import {FileService} from "@/services/file-service";

export function createSsrContainer() {
    const container = createAppContainer();
    registerSsr(container);

    return container;
}

function registerSsr(container: AppContainer) {
    container.register({
        componentParkService: asClass(ComponentParkService, {lifetime: Lifetime.SINGLETON}),
        fileService: asClass(FileService, {lifetime: Lifetime.SINGLETON}),

        deviceService: asClass(DeviceServiceServer, { lifetime: Lifetime.SCOPED }),
        userService: asClass(UserServiceClient, { lifetime: Lifetime.SCOPED }),
        routerService: asClass(RouterServiceServer, {lifetime: Lifetime.SCOPED})
    });
}