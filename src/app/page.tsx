import {Homepage} from "@/compositions-pages/homepage/homepage";
import {getPointsAction} from "@/actions/public/point-actions";
import {Suspense} from "react";

export default async function Page() {
    return <Suspense fallback={null}>
        <PageContent/>
    </Suspense>
}

export async function PageContent() {
    const points = await getPointsAction()

    return <Homepage points={points}/>
}
