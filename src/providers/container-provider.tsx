"use client"

import {AppContainer} from "@/containers/app-container";
import {createContext, ReactNode, useState} from "react";
import {useIsClient} from "@/hooks/is-client";
import {createClientContainer} from "@/containers/client-container";
import {createServerContainer} from "@/containers/server-container";

interface Props {
    children: ReactNode
}

export const ContainerContext = createContext<AppContainer | null>(null);

export function ContainerProvider(props: Props) {
    const {children} = props;
    const isClient = useIsClient();
    const [container] = useState(
        // lazy one time load
        () => isClient ? createClientContainer() : createServerContainer()
    )
    
    return <ContainerContext.Provider value={container}>
        {children}
    </ContainerContext.Provider>
}