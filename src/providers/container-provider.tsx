"use client"

import {AppContainer} from "@/containers/app-container";
import {createContext, ReactNode, useState} from "react";
import {createClientContainer} from "@/containers/client-container";
import {useIsClient} from "@/hooks/is-client";
import {createSsrContainer} from "@/containers/ssr-container";
import {useRouter} from "next/navigation";
import {UserData} from "@/models/user-data";
import {useMount} from "@/hooks/lifecycle-hooks";
import {getUserDataAction} from "@/actions/public/user-actions";

interface Props {
    children: ReactNode
}

export const ContainerContext = createContext<AppContainer | null>(null);
export const UserDataContext = createContext<UserData | null>(null)

export function ContainerProvider(props: Props) {
    const {children} = props;
    const isClient = useIsClient();
    const router = useRouter();
    const [userData, setUserData] = useState<UserData | null>(null);
    const [container] = useState(
        // lazy one time load
        () => isClient ? createClientContainer(router) : createSsrContainer()
    )
    
    useMount(() => {
        getUserDataAction().then(x => {
            setUserData(x)
        });
    })

    return <ContainerContext value={container}>
        <UserDataContext value={userData}>
            {children}
        </UserDataContext>
    </ContainerContext>
}