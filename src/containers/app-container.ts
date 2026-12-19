import {createContainer} from 'awilix';
import {UserService} from "@/services/user-service/user-service.abstract";

export type AppContainer = ReturnType<typeof createAppContainer>;

export type BaseServices = {
    userService: UserService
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
    
}