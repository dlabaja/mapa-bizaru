import styles from "./avatar.module.scss";
import {profilePath} from "@/router/route";
import {Link} from "@/components/link/link";

interface Props {
    username: string
    src: string
    radius: number
}

export const Avatar = (props: Props) => {
    const {username, src, radius} = props;

    return <div className={styles.container} style={{width: radius, height: radius}}>
        <Link route={profilePath(username)}>
            <img src={src} alt={"Avatar"} width={radius} height={radius} className={styles.image}/>
        </Link>
    </div>
}