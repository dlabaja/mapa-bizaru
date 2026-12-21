export function badRequest(message: string) {
    return {
        ok: false,
        code: "BAD_REQUEST",
        message: message
    }
}