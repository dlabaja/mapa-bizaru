import {NextResponse} from "next/server";

export function badRequest(message: string) {
    return NextResponse.json(
        {
            ok: false,
            code: "BAD_REQUEST",
            message
        },
        {
            status: 400
        }
    );
}

export function serverError(message: string) {
    return NextResponse.json(
        {
            ok: false,
            code: "INTERNAL_SERVER_ERROR",
            message
        },
        {
            status: 500
        }
    );
}

export function ok() {
    return NextResponse.json(
        {
            ok: true,
            code: 200
        },
        {
            status: 200
        });
}