"use client"

import {observer} from "mobx-react-lite";
import {User} from "@/models/user";
import {useStore} from "@/hooks/store-hooks";
import {ProfileStore} from "@/compositions-pages/profile/profile-store";
import {ProfileHeader} from "@/compositions/pages/profile/profile-header/profile-header";
import {MainLayout} from "@/compositions/main-layout/main-layout";
import {PostComponent} from "@/compositions/post/post";

interface Props {
    user: User
}

export const ProfilePage = observer((props: Props) => {
    const {user} = props;
    const store = useStore(() => new ProfileStore(user))
    
    return <MainLayout>
        <ProfileHeader store={store}/>
        <div>
            {store.user.posts?.map(post => <PostComponent post={post} key={post.id}/>)}
        </div>
    </MainLayout>
})