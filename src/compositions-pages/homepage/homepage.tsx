"use client"

import {Point} from "@/models/point";
import {HomepageMap} from "@/compositions/pages/homepage/homepage-map/homepage-map";
import {useStore} from "@/hooks/store-hooks";
import {HomepageMapStore} from "@/compositions/pages/homepage/homepage-map/homepage-map.store";
import {useService} from "@/hooks/container-hooks";

interface Props {
    points: Point[]
}

export function Homepage(props: Props) {
    const {points} = props;
    const fileService = useService("fileService");
    const notifyService = useService("notifyService");
    const routerService = useService("routerService");
    
    const store = useStore(() => 
        new HomepageMapStore(points, fileService, notifyService, routerService));

    return <HomepageMap store={store}/>
}