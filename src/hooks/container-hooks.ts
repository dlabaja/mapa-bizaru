import {useContext} from "react";
import {ContainerContext} from "@/providers/container-provider";
import {ClientServices} from "@/containers/client-container";
import {AwilixContainer} from "awilix";

export function useContainer() {
    const context = useContext(ContainerContext) as AwilixContainer<ClientServices>|null;
    if (!context) {
        throw new Error('useContainer must be used inside ContainerProvider');
    }
    return context;
}

export function useService<T extends keyof ClientServices>(serviceName: T) {
    const container = useContainer();
    return container.resolve(serviceName);
}