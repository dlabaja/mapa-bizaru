export enum Route {
    Home = "/",
    Contact = "/contact",
    Calendar = "/calendar",
    Posts = "/posts"
}

function join(...paths: string[]) {
    return paths.join("/");
}

