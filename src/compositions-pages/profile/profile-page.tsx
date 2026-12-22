"use client"

import {observer} from "mobx-react-lite";
import {User} from "@/models/user";
import {useStore} from "@/hooks/store-hooks";
import {ProfileStore} from "@/compositions-pages/profile/profile-store";
import {ProfileHeader} from "@/compositions/pages/profile/profile-header/profile-header";
import {MainLayout} from "@/compositions/main-layout/main-layout";
import {PostComponent} from "@/compositions/post/post";
import {useService} from "@/hooks/container-hooks";

interface Props {
    user: User
}

export const ProfilePage = observer((props: Props) => {
    const {user} = props;
    const routerService = useService("routerService");
    const notifyService = useService("notifyService");
    const store = useStore(() => new ProfileStore(user, routerService, notifyService))
    
    return <MainLayout>
        <ProfileHeader store={store}/>
        <div>
            {store.user.posts?.map(post => <PostComponent post={post} key={post.id}/>)}
        </div>
    </MainLayout>
})