import {Homepage} from "@/pages/homepage";
import {getDb} from "@/containers/server-container";

export default async function Page() {
    const db = await getDb();
    const points = await db.query.point.findMany({
      with: {
        img: true
      }      
    })

    return <Homepage points={points}/>
}
