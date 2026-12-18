export enum Route {
    Home = "/",
    PrivacyPolicy = "/privacy-policy"
}

function join(...paths: string[]) {
    return paths.join("/");
}

