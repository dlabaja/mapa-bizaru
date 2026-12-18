import { getAuth } from "@/auth/auth";
import { toNextJsHandler } from "better-auth/next-js";

export async function GET(request: Request) {
    const auth = await getAuth();
    return toNextJsHandler(auth.handler).GET(request);
}

export async function POST(request: Request) {
    const auth = await getAuth();
    return toNextJsHandler(auth.handler).POST(request);
}