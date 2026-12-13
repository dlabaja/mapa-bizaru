"use client"

import {AppContainer} from "@/containers/app-container";
import {createContext, ReactNode, useState} from "react";
import {createClientContainer} from "@/containers/client-container";

interface Props {
    children: ReactNode
}

export const ContainerContext = createContext<AppContainer | null>(null);

export function ContainerProvider(props: Props) {
    const {children} = props;
    const [container] = useState(
        // lazy one time load
        () => createClientContainer()
    )
    
    return <ContainerContext.Provider value={container}>
        {children}
    </ContainerContext.Provider>
}