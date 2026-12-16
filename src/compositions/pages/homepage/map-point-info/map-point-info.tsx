import {observer} from "mobx-react-lite";
import {Heading} from "@/components/text/heading";
import {Point} from "@/models/point";

interface Props {
    point: Point
    markdown: string | null
}

export const MapPointInfo = observer((props: Props) => {
    const {point, markdown} = props;

    return <div>
        <Heading text={point.name} level={1}/>
        <div dangerouslySetInnerHTML={{__html: markdown || ""}}/>
    </div>
})