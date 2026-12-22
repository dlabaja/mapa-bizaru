import {asClass, asFunction, AwilixContainer, Lifetime} from "awilix";
import {DeviceServiceServer} from "@/services/device-service/device-service.server";
import {AppContainer, BaseServices, createAppContainer} from "@/containers/app-container";
import {DatabaseService} from "@/services/database-service";
import {MarkdownService} from "@/services/markdown-service";
import path from "node:path";
import "server-only";
import {UserServiceServer} from "@/services/user-service/user-service.server";
import type {DeviceService} from "@/services/device-service/device-service.abstract";
import {MediaService} from "@/services/media-service";
import {LoggingService} from "@/services/logging-service";
import {MediaFolder} from "@/enums/media-folder";
import {RouterServiceServer} from "@/services/router-service/router-service.server";

let rootContainer: AwilixContainer<ServerServices> | null = null;

export interface ServerServices extends BaseServices {
    deviceService: DeviceService
    databaseService: DatabaseService
    markdownService: MarkdownService
    mediaService: MediaService
    loggingService: LoggingService
}

async function createServerContainer() {
    const container = createAppContainer() as AwilixContainer<ServerServices>;
    await registerServer(container);

    return container;
}

async function registerServer(container: AppContainer) {
    const connectionString = process.env.DB_PATH;
    if (!connectionString) {
        throw new Error("Connection string not found");
    }

    const markdownService = new MarkdownService(path.resolve(process.cwd(), "src", "data", "wiki"));
    const mediaService = new MediaService();
    
    container.register({
        markdownService: asFunction(() => markdownService, {lifetime: Lifetime.SINGLETON}),
        mediaService: asFunction(() => mediaService, {lifetime: Lifetime.SINGLETON}),
        loggingService: asClass(LoggingService, {lifetime: Lifetime.SINGLETON}),
        
        userService: asClass(UserServiceServer, { lifetime: Lifetime.SCOPED }),
        deviceService: asClass(DeviceServiceServer, {lifetime: Lifetime.SCOPED}),
        databaseService: asFunction(() => new DatabaseService(connectionString), {lifetime: Lifetime.SCOPED}),
        routerService: asClass(RouterServiceServer, {lifetime: Lifetime.SCOPED})
    });
    
    await markdownService.init();
    await mediaService.init(Object.values(MediaFolder));
}

// singletony nechá stejný, scoped a transient vytvoří znovu
export async function getServerContainer() {
    if (!rootContainer) {
        rootContainer = await createServerContainer();        
    }
    return rootContainer.createScope();
}

export async function getService<T extends keyof ServerServices>(serviceName: T) {
    const container = await getServerContainer();
    return container.resolve(serviceName);
}

export async function getDb() {
    const container = await getServerContainer();
    return container.resolve("databaseService").db;
}

export async function getSession() {
    const container = await getServerContainer();
    const userService = container.resolve("userService");
    return await userService.getSessionAsync();
}