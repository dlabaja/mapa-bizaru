import {Homepage} from "@/pages-compositions/homepage";
import {getPointsAction} from "@/actions/point-actions";

export default async function Page() {
    const points = await getPointsAction()

    return <Homepage points={points}/>
}
