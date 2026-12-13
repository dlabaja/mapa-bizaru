import {InteractiveMap} from "@/components/interactive-map/interactive-map";

export function Homepage() {
    return <div style={{display: "flex", flex: 1}}>
        <InteractiveMap sus={1}/>
    </div>
}