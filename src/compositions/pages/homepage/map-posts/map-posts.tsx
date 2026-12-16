import {observer} from "mobx-react-lite";
import {Post} from "@/models/post";

interface Props {
    posts: Post[]
}

export const MapPosts = observer((props: Props) => {
    return <div>
        Příspěvky
    </div>
})