import {useContext} from "react";
import {ContainerContext} from "@/providers/container-provider";
import {AppServices} from "@/containers/app-container";

export function useContainer() {
    const context = useContext(ContainerContext);
    if (!context) {
        throw new Error('useContainer must be used inside ContainerProvider');
    }
    return context;
}

export function useService<T extends keyof AppServices>(serviceName: T) {
    const container = useContainer();
    return container.resolve(serviceName);
}