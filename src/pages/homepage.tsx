import { Client } from "@/components/client/client";
import {InteractiveMap} from "@/components/interactive-map/interactive-map";

export function Homepage() {
    return <Client>
        <InteractiveMap sus={1}/>
    </Client>
}