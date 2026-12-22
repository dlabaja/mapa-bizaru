export function pageMetadata(title?: string) {
    return {
        title: title ? `${title} | Mapa bizáru` : "Mapa bizáru",
        description: "Sdílení míst, kde se psaly dějiny",
        manifest: "/site.webmanifest"
    }
}