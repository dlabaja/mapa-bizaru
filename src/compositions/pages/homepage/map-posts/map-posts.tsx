import {observer} from "mobx-react-lite";
import {Post} from "@/models/post";
import {PostComponent} from "@/compositions/post/post";

interface Props {
    posts: Post[]
}

export const MapPosts = observer((props: Props) => {
    const {posts} = props;
    
    //         {posts.map((post, i) => <PostComponent post={post} key={i}/>)}
    
    return <div>
        <PostComponent post={undefined}/>
    </div>
})