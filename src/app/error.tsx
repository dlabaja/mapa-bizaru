"use client"

import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";

export default function ErrorPage() {
    return <Text fontSize={FontSize.XXL_48} style={{margin: "auto"}}>
        Chyba :(
    </Text>
}