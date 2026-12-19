import { createAuthClient } from "better-auth/react";
import {inferAdditionalFields} from "better-auth/client/plugins";
import type {Auth} from "@/auth/auth";

export type AuthClient = typeof authClient

export const authClient = createAuthClient({
    plugins: [inferAdditionalFields<Auth>()],
});
