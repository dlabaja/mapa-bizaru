"use client"

import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import {Link} from "@/components/link/link";

export default function NotFound() {
    return <Text fontSize={FontSize.XXL_48} style={{margin: "auto"}}>
        <Link route={"https://www.youtube.com/@page404cz"}>
            404 Page Not Found
        </Link>
    </Text>
}