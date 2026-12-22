"use client"

import {AppContainer} from "@/containers/app-container";
import {createContext, ReactNode, useState} from "react";
import {createClientContainer} from "@/containers/client-container";
import {useIsClient} from "@/hooks/is-client";
import {createSsrContainer} from "@/containers/ssr-container";
import {useRouter} from "next/navigation";

interface Props {
    children: ReactNode
}

export const ContainerContext = createContext<AppContainer | null>(null);

export function ContainerProvider(props: Props) {
    const {children} = props;
    const isClient = useIsClient();
    const router = useRouter();
    const [container] = useState(
        // lazy one time load
        () => isClient ? createClientContainer(router) : createSsrContainer()
    )
    
    return <ContainerContext.Provider value={container}>
        {children}
    </ContainerContext.Provider>
}