import {useContext} from "react";
import {ContainerContext} from "@/providers/container-provider";

export function useContainer() {
    const ctx = useContext(ContainerContext);
    if (!ctx) {
        throw new Error('useContainer must be used inside ContainerProvider');
    }
    return ctx;
}