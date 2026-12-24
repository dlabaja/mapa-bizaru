import {asClass, createContainer, Lifetime} from 'awilix';
import {UserService} from "@/services/user-service/user-service.abstract";
import {NotifyService} from "@/services/notify-service";
import {RouterService} from "@/services/router-service/router-service.abstract";
import {FileService} from "@/services/file-service";

export type AppContainer = ReturnType<typeof createAppContainer>;

export type BaseServices = {
    userService: UserService
    routerService: RouterService
    notifyService: NotifyService
    fileService: FileService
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
        fileService: asClass(FileService, {lifetime: Lifetime.SINGLETON}),

        notifyService: asClass(NotifyService, {lifetime: "SCOPED"})
    })
}