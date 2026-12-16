"use client"

import {InteractiveMap} from "@/components/interactive-map/interactive-map";
import {Point} from "@/models/point";

interface Props {
    points: Point[]
}

export function Homepage(props: Props) {
    const {points} = props;
    
    return <div style={{display: "flex", flex: 1}}>
        <InteractiveMap points={points}/>
    </div>
}