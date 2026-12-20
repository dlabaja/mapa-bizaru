import {asClass, createContainer} from 'awilix';
import {UserService} from "@/services/user-service/user-service.abstract";
import {RouterService} from "@/services/router-service";

export type AppContainer = ReturnType<typeof createAppContainer>;

export type BaseServices = {
    userService: UserService
    routerService: RouterService
}

export function createAppContainer() {
    const container = createContainer<BaseServices>({
        injectionMode: "PROXY", // kontejner = jeden parametr
        strict: true
    });

    registerBase(container)

    return container;
}

export function registerBase(container: AppContainer) {
    container.register({
        routerService: asClass(RouterService, {lifetime: "SINGLETON"}),
    })
}