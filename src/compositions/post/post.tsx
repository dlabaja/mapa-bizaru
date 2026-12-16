import {observer} from "mobx-react-lite";
import {Carousel} from "@/components/carousel/carousel";
import {MediaType} from "@/enums/media-type";
import {Post} from "@/models/post";

interface Props {
    post?: Post
}

export const PostComponent = observer((props: Props) => {
    return <div>
        <Carousel
            media={[
                {src: "https://www.forum-olomouckych-iniciativ.cz/_astro/iols.wJ9HM_c4_XeaHd.webp", type: MediaType.IMAGE},
                {src: "https://www.forum-olomouckych-iniciativ.cz/_astro/stojime-za-kulturou.BerTf5Uh_1WrsTG.svg", type: MediaType.IMAGE},
                {src: "https://www.forum-olomouckych-iniciativ.cz/_astro/up-za-media.CPlU5ANb_Z1Qyho5.webp", type: MediaType.IMAGE},
                {src: "https://www.forum-olomouckych-iniciativ.cz/_astro/iols-text.DkqiBjQy_1EWzoP.webp", type: MediaType.IMAGE}]}
        />
    </div>
})