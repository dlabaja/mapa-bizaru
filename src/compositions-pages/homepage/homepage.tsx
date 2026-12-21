"use client"

import {Point} from "@/models/point";
import {HomepageMap} from "@/compositions/pages/homepage/homepage-map/homepage-map";

interface Props {
    points: Point[]
}

export function Homepage(props: Props) {
    const {points} = props;
    
    return <HomepageMap points={points}/>
}