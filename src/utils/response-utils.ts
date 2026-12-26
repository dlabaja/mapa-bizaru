import {NextResponse} from "next/server";

export function badRequest(message: string) {
    return NextResponse.json({ok: false, error: message}, {status: 400});
}

export function serverError(message: string) {
    return NextResponse.json({ok: false, error: message}, {status: 500});
}

export function ok() {
    return NextResponse.json({ok: true});
}

export function fileTooBig() {
    return NextResponse.json({ok: false}, {status: 413});
}