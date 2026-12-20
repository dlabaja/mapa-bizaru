import {Homepage} from "@/pages-compositions/homepage";
import {getPointsAction} from "@/actions/public/point-actions";

export default async function Page() {
    const points = await getPointsAction()

    return <Homepage points={points}/>
}
