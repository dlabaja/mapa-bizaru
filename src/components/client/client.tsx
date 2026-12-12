"use client"

import {ReactNode, useState} from "react";
import {useMount} from "@/hooks/lifecycle-hooks";

interface Props {
    children: ReactNode
}

export function Client(props: Props) {
    const {children} = props;
    const [content, setContent] = useState<ReactNode|null>(null);
    
    useMount(() => {
        setContent(children);
    })
    
    return content
}