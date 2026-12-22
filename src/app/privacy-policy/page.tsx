import { PrivacyPolicyPage } from "@/compositions-pages/privacy-policy/privacy-policy-page";
import type {Metadata} from "next";
import {pageMetadata} from "@/utils/page-utils";

export const metadata: Metadata = pageMetadata("Privacy policy");

export default async function Page() {
    return <PrivacyPolicyPage/>
}