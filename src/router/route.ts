export enum Route {
    Home = "/",
    PrivacyPolicy = "/privacy-policy",
    Profile = "/profile"
}

function join(...paths: string[]) {
    return paths.join("/");
}

export function profilePath(username: string) {
    return join(Route.Profile, username)
}

