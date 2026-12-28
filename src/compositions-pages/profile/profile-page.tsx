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
import {ProfilePoints} from "@/compositions/pages/profile/profile-points/profile-points";
import {Gap} from "@/components/gap/gap";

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
            <ProfilePoints title={"Navštívené"} points={user.pointVisited?.flatMap(x => x.point ? [x.point] : []) ?? []}/>
            <ProfilePoints title={"Oblíbené"} points={user.pointLikes?.flatMap(x => x.point ? [x.point] : []) ?? []}/>
            <ProfilePosts store={store} />
            <Gap height={16}/>
        </FlexColumn>
    </MainLayout>
})