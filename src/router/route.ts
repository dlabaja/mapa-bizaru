export enum Route {
    Home = "/",
}

function join(...paths: string[]) {
    return paths.join("/");
}

