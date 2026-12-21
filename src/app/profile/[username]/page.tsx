import {getUserByUsernameAction} from "@/actions/internal/user-actions";
import {ProfilePage} from "@/compositions-pages/profile/profile-page";
import {notFound} from "next/navigation";
import {Suspense} from "react";

interface Params {
    username: string
}

// suspense aby next neřval a já si mohl zjistit params
export default function Page({params}: {params: Promise<Params>}) {
    return <Suspense fallback={<div></div>}>
        <PageContent params={params}/>
    </Suspense>
}

export async function PageContent({params}: {params: Promise<Params>}) {
    const {username} = await params;
    const user = await getUserByUsernameAction(username);

    if (!user) {
        return notFound();
    }
    
    return <ProfilePage user={user}/>
}