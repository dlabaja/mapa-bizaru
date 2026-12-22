"use client"

import {AppContainer, BaseServices, createAppContainer} from "@/containers/app-container";
import {asClass, asFunction, Lifetime} from "awilix";
import {DeviceServiceClient} from "@/services/device-service/device-service.client";
import {UserServiceClient} from "@/services/user-service/user-service.client";
import {ComponentParkService} from "@/services/component-park-service";
import type {DeviceService} from "@/services/device-service/device-service.abstract";
import {RouterServiceClient} from "@/services/router-service/router-service.client";
import {AppRouterInstance} from "next/dist/shared/lib/app-router-context.shared-runtime";
import {FileService} from "@/services/file-service";

export interface ClientServices extends BaseServices {
    deviceService: DeviceService
    componentParkService: ComponentParkService
    fileService: FileService
}

export function createClientContainer(router: AppRouterInstance) {
    const container = createAppContainer();
    registerClient(container, router);

    return container;
}

function registerClient(container: AppContainer, router: AppRouterInstance) {
    const routerService = new RouterServiceClient(router)
    
    container.register({
        componentParkService: asClass(ComponentParkService, {lifetime: Lifetime.SINGLETON}),
        fileService: asClass(FileService, {lifetime: Lifetime.SINGLETON}),

        deviceService: asClass(DeviceServiceClient, { lifetime: Lifetime.SCOPED }),
        userService: asClass(UserServiceClient, { lifetime: Lifetime.SCOPED }),
        routerService: asFunction(() => routerService, {lifetime: Lifetime.SCOPED})
    });
}