import {asClass, asFunction, AwilixContainer, Lifetime} from "awilix";
import {DeviceServiceServer} from "@/services/device-service/device-service.server";
import {AppContainer, AppServices, createAppContainer} from "@/containers/app-container";
import {DatabaseService} from "@/services/database-service";
import {MarkdownService} from "@/services/markdown-service";
import path from "node:path";
import "server-only";
import {UserServiceClient} from "@/services/user-service/user-service.client";
import {UserServiceServer} from "@/services/user-service/user-service.server";

let rootContainer: AwilixContainer<AppServices> | null = null;

async function createServerContainer() {
    const container = createAppContainer();
    await registerServer(container);

    return container;
}

async function registerServer(container: AppContainer) {
    const connectionString = process.env.DB_FILE_NAME;
    if (!connectionString) {
        throw new Error("Connection string not found");
    }

    const markdownService = new MarkdownService(path.resolve(process.cwd(), "src", "data", "wiki"));
    
    container.register({
        deviceService: asClass(DeviceServiceServer, {lifetime: Lifetime.SCOPED}),
        databaseService: asFunction(() => new DatabaseService(connectionString), {lifetime: Lifetime.SCOPED}),
        markdownService: asFunction(() => markdownService, {lifetime: Lifetime.SINGLETON}),
        userService: asClass(UserServiceServer, { lifetime: Lifetime.SCOPED }),
    });
    
    await markdownService.init();
}

// singletony nechá stejný, scoped a transient vytvoří znovu
export async function getServerContainer() {
    if (!rootContainer) {
        rootContainer = await createServerContainer();        
    }
    return rootContainer.createScope();
}

export async function getService<T extends keyof AppServices>(serviceName: T) {
    const container = await getServerContainer();
    return container.resolve(serviceName);
}

export async function getDb() {
    const container = await getServerContainer();
    return container.resolve("databaseService").db;
}