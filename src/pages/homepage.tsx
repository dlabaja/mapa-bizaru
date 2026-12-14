import {InteractiveMap} from "@/components/interactive-map/interactive-map";
import {getService} from "@/containers/server-container";

export async function Homepage() {
    const databaseService = await getService("databaseService");
    
    return <div style={{display: "flex", flex: 1}}>
        <InteractiveMap/>
    </div>
}