"use client"

import {observer} from "mobx-react-lite";
import {User} from "@/models/user";
import {useStore} from "@/hooks/store-hooks";
import {ProfileStore} from "@/compositions-pages/profile/profile-store";
import {ProfileHeader} from "@/compositions/pages/profile/profile-header/profile-header";
import {MainLayout} from "@/compositions/main-layout/main-layout";
import {useService} from "@/hooks/container-hooks";
import {ProfilePosts} from "@/compositions/pages/profile/profile-posts/profile-posts";
import {FlexColumn} from "@/components/flex/flex-column";
import { FlexGap } from "@/enums/flex";

interface Props {
    user: User
}

export const ProfilePage = observer((props: Props) => {
    const {user} = props;
    const routerService = useService("routerService");
    const notifyService = useService("notifyService");
    const store = useStore(() => new ProfileStore(user, routerService, notifyService))

    return <MainLayout>
        <FlexColumn gap={FlexGap.LARGE_32} fullWidth>
            <ProfileHeader store={store}/>
            <ProfilePosts store={store} />
        </FlexColumn>
    </MainLayout>
})