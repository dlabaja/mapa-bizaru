import styles from "./avatar.module.scss";
import {Image} from "@/components/image/image";

interface Props {
    src: string
    radius: number
}

export const Avatar = (props: Props) => {
    const {src, radius} = props;

    return <div className={styles.container} style={{width: radius, height: radius}}>
        <Image src={src} alt={"Avatar"} width={radius} height={radius}/>
    </div>
}