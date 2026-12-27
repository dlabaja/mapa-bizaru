import {MediaType} from "@/enums/media-type";
import {useState} from "react";
import {observer} from "mobx-react-lite";
import styles from "./carousel.module.scss";
import {cn} from "@/utils/style-utils";

export interface Media {
    src: string
    type: MediaType
}

interface Props {
   media: Media[]
}

export const Carousel = observer((props: Props) => {
    const {media} = props
    const [currentIndex, setCurrentIndex] = useState<number>(0);

    function getMediaByType(media: Media, index: number) {
        switch (media.type) {
            case MediaType.IMAGE:
                return <img
                    key={index}
                    src={media.src} 
                    alt={"post"} 
                    className={cn(styles.media, index !== currentIndex && styles.hidden)}
                />
            case MediaType.VIDEO:
                return <video
                    key={index}
                    src={media.src} 
                    controls
                    className={cn(styles.media, index !== currentIndex && styles.hidden)}
                />
        }
    }
    
    if (!media.length) {
        return null;
    }

    return <div className={styles.container}>
        <button
            onClick={() => {
                setCurrentIndex(currentIndex - 1);
            }}
            className={cn(styles.button, styles.left, currentIndex === 0 && styles.hidden)}
        >
            <div className={cn(styles.buttonContent)}>
                &lsaquo;
            </div>
        </button>
        <button
            onClick={() => {
                setCurrentIndex(currentIndex + 1);
            }}
            className={cn(styles.button, styles.right, currentIndex === (media.length - 1) && styles.hidden)}
        >
            <div className={cn(styles.buttonContent)}>
                &rsaquo;
            </div>
        </button>
        {media.map((x, i) => getMediaByType(media[i], i))}
    </div>
})