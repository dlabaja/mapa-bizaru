export function stripQueryParams(url: string) {
    return url.split("?")[0]
}

export function withRandomQueryParam(url: string) {
    return `${url}?x=${Date.now()}`
}