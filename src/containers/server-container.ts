import {asClass, asFunction, AwilixContainer, Lifetime} from "awilix";
import {DeviceServiceServer} from "@/services/device-service/device-service.server";
import {AppContainer, AppServices, createAppContainer} from "@/containers/app-container";
import {DatabaseService} from "@/services/database-service";
// import "server-only";

let rootContainer: AwilixContainer<AppServices> | null = null;

function createServerContainer() {
    const container = createAppContainer();
    registerServer(container);

    return container;
}

function registerServer(container: AppContainer) {
    const connectionString = process.env.DB_FILE_NAME;
    if (!connectionString) {
        throw new Error("Connection string not found");
    }

    container.register({
        deviceService: asClass(DeviceServiceServer, {lifetime: Lifetime.SCOPED}),
        databaseService: asFunction(() => new DatabaseService(connectionString), {lifetime: Lifetime.SCOPED}),
    });
}

// singletony nechá stejný, scoped a transient vytvoří znovu
export function getServerContainer() {
    if (!rootContainer) {
        rootContainer = createServerContainer();        
    }
    return rootContainer.createScope();
}

export function getService<T extends keyof AppServices>(serviceName: T) {
    const container = getServerContainer();
    return container.resolve(serviceName);
}