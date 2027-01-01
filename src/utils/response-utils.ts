import {NextResponse} from "next/server";

export function badRequest(message: string) {
    return NextResponse.json({error: message}, {status: 400});
}

export function serverError(message: string) {
    return NextResponse.json({error: message}, {status: 500});
}

export function ok(data?: any) {
    return NextResponse.json(data ?? {ok: true});
}

export function fileTooBig() {
    return NextResponse.json({}, {status: 413});
}